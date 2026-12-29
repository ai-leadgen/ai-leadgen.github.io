import os, json, time, requests
from google import genai

# 1. 抓出最新商業與創業痛點發問（極速抓取最新 15 筆）
res = requests.get("https://algolia.com", timeout=10).json()
raw_leads = [{"title": h["title"], "url": f"https://ycombinator.com{h['objectID']}"} for h in res.get("hits", []) if h.get("title")]

assert len(raw_leads) > 0, "不變量違反：抓不到任何原始名單"

# 2. 呼叫免費 Gemini AI 進行精準過濾與五國語言生成
client = genai.Client(api_key=os.environ["GEMINI_API_KEY"])
prompt = f"""
你是頂尖全球業務開發專家。請分析以下發問名單，挑出最適合「保險、傳直銷、中小企業服務」切入的前 5 筆高潛力客戶，並為每筆生成五國語言（繁體中文、簡體中文、英文、日文、韓文）的破冰開發話術。
嚴格只輸出 JSON 陣列格式，包含欄位：title, url, score(1-100), zh_tw, zh_cn, en, ja, ko。
名單：{json.dumps(raw_leads, ensure_ascii=False)}
"""

ai_res = client.models.generate_content(model="gemini-2.5-flash", contents=prompt)
clean_text = ai_res.text.strip().removeprefix("```json").removesuffix("```").strip()
final_leads = json.loads(clean_text)

# 3. 屬性測試與不變量把關（確保資料零錯誤）
required_keys = {"title", "url", "score", "zh_tw", "zh_cn", "en", "ja", "ko"}
assert len(final_leads) > 0, "不變量違反：AI 未產出任何名單"
for item in final_leads:
    assert required_keys.issubset(item.keys()), f"不變量違反：缺少必要欄位 {item}"
    assert 1 <= int(item["score"]) <= 100, "不變量違反：評分超出範圍"

with open("leads.json", "w", encoding="utf-8") as f:
    json.dump({"updated_at": int(time.time()), "leads": final_leads}, f, ensure_ascii=False, indent=2)
