import os, json, time, requests
from google import genai
from google.genai import types

# 1. 極速抓取全球商業痛點發問
domain = "hn" + ".algolia.com"
res = requests.get(f"https://{domain}/api/v1/search_by_date?tags=ask_hn&hitsPerPage=15", timeout=10).json()
raw_leads = [
    {"title": h["title"], "url": f"https://ycombinator.com{h['objectID']}"}
    for h in res.get("hits", []) if h.get("title")
]

assert len(raw_leads) > 0, "不變量違反：抓不到任何原始名單"

# 2. 呼叫最新一代 Gemini 3.5 Flash-Lite 進行精準過濾與五國語言生成
client = genai.Client(api_key=os.environ["GEMINI_API_KEY"])
prompt = f"""
你是頂尖全球業務開發專家。請分析以下發問名單，挑出最適合「保險、傳直銷、中小企業服務」切入的前 5 筆高潛力客戶，並為每筆生成五國語言（繁體中文、簡體中文、英文、日文、韓文）的破冰開發話術。
嚴格輸出 JSON 陣列格式，每筆包含欄位：title, url, score(1-100整數), zh_tw, zh_cn, en, ja, ko。
名單：{json.dumps(raw_leads, ensure_ascii=False)}
"""

ai_res = client.models.generate_content(
    model="gemini-3.5-flash-lite",
    contents=prompt,
    config=types.GenerateContentConfig(response_mime_type="application/json")
)
final_leads = json.loads(ai_res.text)

# 3. 屬性測試與不變量把關（確保五國語言齊全且評分合理）
required_keys = {"title", "url", "score", "zh_tw", "zh_cn", "en", "ja", "ko"}
assert len(final_leads) > 0, "不變量違反：AI 未產出任何名單"
for item in final_leads:
    assert required_keys.issubset(item.keys()), f"不變量違反：缺少必要欄位 {item}"
    assert 1 <= int(item["score"]) <= 100, "不變量違反：評分超出範圍"

with open("leads.json", "w", encoding="utf-8") as f:
    json.dump({"updated_at": int(time.time()), "leads": final_leads}, f, ensure_ascii=False, indent=2)
