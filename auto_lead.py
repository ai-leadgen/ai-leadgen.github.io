import json
import urllib.request

# 1. 抓取全球商業與創業者的真實公開發問 (使用官方穩定資料源，速度極快且不擋雲端主機)
def fetch_posts():
    url = "https://algolia.com"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req) as response:
        data = json.loads(response.read().decode())
        return data.get('hits', [])

# 2. 屬性測試 (將修過的錯誤變成不變量，確保資料格式永遠正確、絕不空轉)
def test_invariants(posts):
    assert isinstance(posts, list), "不變量失敗：回傳資料必須是列表"
    assert len(posts) > 0, "不變量失敗：抓取列表不可為空"
    for p in posts:
        assert 'author' in p and 'title' in p, "不變量失敗：缺少發文者或標題欄位"

# 3. 執行主流程
def main():
    posts = fetch_posts()
    test_invariants(posts) # 實證檢查點
    
    qualified_leads = []
    for p in posts:
        title = p.get('title') or ''
        author = p.get('author') or ''
        link = p.get('url') or f"https://ycombinator.com{p.get('objectID')}"
        qualified_leads.append({
            "author": author,
            "title": title,
            "url": link
        })
            
    with open("leads.json", "w", encoding="utf-8") as f:
        json.dump(qualified_leads, f, ensure_ascii=False, indent=2)
    print(f"實證通過！成功抓出 {len(qualified_leads)} 筆最新潛在客戶名單。")

if __name__ == "__main__":
    main()
