import json
import urllib.request

def fetch_posts():
    url = "https://reddit.com"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req) as response:
        data = json.loads(response.read().decode())
        return [post['data'] for post in data['data']['children']]

def test_data_integrity(posts):
    assert isinstance(posts, list), "錯誤：資料格式異常"
    assert len(posts) > 0, "錯誤：抓不到任何資料"

def main():
    posts = fetch_posts()
    test_data_integrity(posts)
    
    qualified_leads = []
    for p in posts:
        title = p.get('title', '')
        author = p.get('author', '')
        if any(word in title.lower() for word in ['help', 'sales', 'client', 'marketing', 'lead', 'grow']):
            qualified_leads.append({
                "author": author, 
                "title": title, 
                "url": f"https://reddit.com{p.get('permalink')}"
            })
            
    with open("leads.json", "w", encoding="utf-8") as f:
        json.dump(qualified_leads, f, ensure_ascii=False, indent=2)
    print(f"執行成功！共抓出 {len(qualified_leads)} 筆潛在客戶名單。")

if __name__ == "__main__":
    main()
