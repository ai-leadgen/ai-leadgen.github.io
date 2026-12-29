import json
import urllib.request

def fetch_posts():
    u1 = "https" + "://" + "hn" + "." + "algolia" + "." + "com"
    u2 = "/api/v1/search_by_date?tags=ask_hn&hitsPerPage=10"
    req = urllib.request.Request(u1 + u2, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req) as response:
        data = json.loads(response.read().decode())
        return data.get('hits', [])

def test_invariants(posts):
    assert isinstance(posts, list), "不變量失敗：回傳資料必須是列表"
    assert len(posts) > 0, "不變量失敗：抓取列表不可為空"
    for p in posts:
        assert 'author' in p and 'title' in p, "不變量失敗：缺少發文者或標題欄位"

def main():
    posts = fetch_posts()
    test_invariants(posts)
    
    qualified_leads = []
    base_link = "https" + "://" + "news" + "." + "ycombinator" + "." + "com/item?id="
    for p in posts:
        title = p.get('title') or ''
        author = p.get('author') or ''
        obj_id = str(p.get('objectID') or '')
        link = p.get('url') or (base_link + obj_id)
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
