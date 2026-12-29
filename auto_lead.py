import os, json, time, requests
from google import genai
from google.genai import types

# 1. 極速抓取全球商業痛點發問
domain = "hn" + ".algolia.com"
res = requests.get(f"https://{domain}/api/v1/search_by_date?tags=ask_hn&hitsPerPage=35", timeout=10).json()
raw_leads = [
    {"title": h["title"], "url": f"https://ycombinator.com{h['objectID']}"}
    for h in res.get("hits", []) if h.get("title")
]
assert len(raw_leads) > 0, "不變量違反：抓不到任何原始名單"

# 2. 現役最新 Gemini 模型自動備援（防退役、防尖峰 503 塞車）
client = genai.Client(api_key=os.environ["GEMINI_API_KEY"])
prompt = f"""
你是頂尖全球業務開發專家。請從以下發問名單中，挑出最適合「保險、傳直銷、中小企業服務」切入的前 15 筆高成交潛力客戶（成交指數 80 到 99 之間），並為每筆生成五國語言（繁體中文、簡體中文、英文、日文、韓文）破冰開發話術。
嚴格輸出 JSON 陣列格式，每筆包含欄位：title, url, score(80-99整數), zh_tw, zh_cn, en, ja, ko。
名單：{json.dumps(raw_leads, ensure_ascii=False)}
"""

final_leads = None
last_err = None
for m in ["gemini-3.5-flash-lite", "gemini-3-flash-preview", "gemini-3.5-flash-lite"]:
    try:
        ai_res = client.models.generate_content(
            model=m, contents=prompt,
            config=types.GenerateContentConfig(response_mime_type="application/json")
        )
        final_leads = json.loads(ai_res.text)
        break
    except Exception as e:
        last_err = e
        time.sleep(5)

# 3. 屬性測試與不變量把關（所有歷史 Bug 轉化為自動攔截關卡）
assert final_leads and len(final_leads) > 0, f"不變量違反：AI 未產出名單 ({last_err})"
req_keys = {"title", "url", "score", "zh_tw", "zh_cn", "en", "ja", "ko"}
for item in final_leads:
    assert req_keys.issubset(item.keys()), f"不變量違反：缺少五國語言欄位 {item}"
    assert 80 <= int(item["score"]) <= 99, "不變量違反：成交分數不在 80-99 區間"
    assert item["url"].startswith("https://"), "不變量違反：客戶網址格式異常"

with open("leads.json", "w", encoding="utf-8") as f:
    json.dump({"updated_at": int(time.time()), "leads": final_leads}, f, ensure_ascii=False, indent=2)
