const UI_I18N = {
  zh_tw: {
    authT: "👤 會員登入/註冊（每月限15筆免費完整名單）", uN: "姓名/暱稱", uE: "信箱(含扣款3天前通知)",
    adTxt: "同意接收行銷廣告與10%分潤條款，接受不退費與續訂前3天提醒。", btnIn: "確認登入", btnCl: "關閉",
    planSec: "💎 試賣期 6 大美金商業方案（原價劃掉・名額越多每人成本越低）",
    freeBtn: "🎁 註冊免費領取", payBtn: p => PAY_ON ? `💳 PayPal 訂閱 ${p}/月` : `⏳ 預留 PayPal (${p}/月)`,
    pNames: ["🎁 免費體驗版","🚀 方案一：業務啟動版","⚡ 方案二：菁英突破版","🔥 方案三：全能影音成交版","💎 方案四：王牌組織戰隊版","🏢 方案五：企業十人印鈔版","👑 方案六：全球總裁帝國版"],
    pUnits: ["每人 $0","每人 $49.9/月","每人僅 $49.95/月","每人僅 $66.63/月","每人僅 $59.98/月","10名額每人 $39.99/月","25名額每人 $19.99/月"],
    pSeats: ["1名額｜每日1筆(月限15筆)","1名額｜月60筆｜不含影片","2名額｜月120筆｜不含影片","3名額｜月250筆＋20部影片","5名額｜月500筆＋30部影片","10名額｜月1200筆＋40部影片","25名額｜無限名單＋50部影片"]
  },
  zh_cn: {
    authT: "👤 会员登录/注册（每月限15笔免费完整名单）", uN: "姓名/昵称", uE: "邮箱(含扣款3天前通知)",
    adTxt: "同意接收营销广告与10%分润条款，接受不退费与续订前3天提醒。", btnIn: "确认登录", btnCl: "关闭",
    planSec: "💎 试卖期 6 大美金商业方案（原价划掉・名额越多每人成本越低）",
    freeBtn: "🎁 注册免费领取", payBtn: p => PAY_ON ? `💳 PayPal 订阅 ${p}/月` : `⏳ 预留 PayPal (${p}/月)`,
    pNames: ["🎁 免费体验版","🚀 方案一：业务启动版","⚡ 方案二：精英突破版","🔥 方案三：全能影音成交版","💎 方案四：王牌组织战队版","🏢 方案五：企业十人印钞版","👑 方案六：全球总裁帝国版"],
    pUnits: ["每人 $0","每人 $49.9/月","每人仅 $49.95/月","每人仅 $66.63/月","每人仅 $59.98/月","10名额每人 $39.99/月","25名额每人 $19.99/月"],
    pSeats: ["1名额｜每日1笔(月限15笔)","1名额｜月60笔｜不含视频","2名额｜月120笔｜不含视频","3名额｜月250笔＋20部视频","5名额｜月500笔＋30部视频","10名额｜月1200笔＋40部视频","25名额｜无限名单＋50部视频"]
  },
  en: {
    authT: "👤 Member Login / Sign Up (15 Free Full Leads/Mo)", uN: "Full Name / Nickname", uE: "Email (3-Day Renewal Notice)",
    adTxt: "I agree to marketing emails, 10% profit-share terms, no-refund policy & 3-day renewal reminder.", btnIn: "Login / Register", btnCl: "Close",
    planSec: "💎 Early-Bird Sale: 6 USD Commercial Plans (Strikethrough Pricing · Lower Cost Per Seat)",
    freeBtn: "🎁 Sign Up Free", payBtn: p => PAY_ON ? `💳 Subscribe ${p}/mo via PayPal` : `⏳ Reserved PayPal (${p}/mo)`,
    pNames: ["🎁 Free Trial Plan","🚀 Plan 1: Sales Starter","⚡ Plan 2: Elite Breakthrough","🔥 Plan 3: Video Closer Pro","💎 Plan 4: Ace Team Squad","🏢 Plan 5: Enterprise 10-Seat","👑 Plan 6: Global Empire"],
    pUnits: ["$0 / user","$49.9 / user","$49.95 / user","$66.63 / user","$59.98 / user","$39.99 / user (10 seats)","$19.99 / user (25 seats)"],
    pSeats: ["1 Seat | 1 Lead/Day (15/mo)","1 Seat | 60 Leads/mo | No Video","2 Seats | 120 Leads/mo | No Video","3 Seats | 250 Leads + 20 Videos","5 Seats | 500 Leads + 30 Videos","10 Seats | 1,200 Leads + 40 Videos","25 Seats | Unlimited Leads + 50 Videos"],
    perks: [
      ["Preview daily lead clues without login","Login + ad opt-in unlocks 1 full lead/day (15/mo max)","Free 5-language switching","1 free short-video script trial","10% profit-share tracking code","Cloud account data retention"],
      ["$69.9 crossed out → $49.9/mo early-bird price","Unlock 60 high-intent leads/mo (83% close rate)","5-language icebreaker scripts included","15 mins/day workflow, 1 deal pays for itself","Includes 1 free short-video script trial","CSV export & 10% profit-share rewards"],
      ["$129.9 crossed out → $49.95/user for 2 seats","Double quota: 120 leads/mo (86% close rate)","Deep pain-point scripts boost reply rates","Step-by-step follow-up reminders","5-language global outreach ready","Weekly updated high-converting scripts"],
      ["$239.9 crossed out → $66.63/user for 3 seats","Unlocks 20 AI short-video scripts/mo (no extra fee)","3-second viral hook & objection-handling scripts","250 leads/mo (90% close rate) + video inbound","5-language video & outreach scripts","Fast ROI: 1 closed deal multiplies profit"],
      ["$379.9 crossed out → $59.98/user for 5 seats","Unlocks 30 AI short-video scripts/mo","500 high-budget leads/mo (94% close rate)","Exclusive team recruiting & closing scripts","1-hour early access to top-scored leads","5 independent logins with supervisor tracking"],
      ["$499.9 crossed out → $39.99/user for 10 seats","Unlocks 40 AI short-video scripts/mo","1,200 enterprise B2B leads/mo (97% close rate)","Under $1.3/day per rep for 24/7 AI prospecting","Cuts 90% wasted ad & training spend","Full 10% share & 70% net margin CSV reports"],
      ["$511.9 crossed out → $19.99/user for 25 seats","Unlocks 50 AI short-video scripts/mo","Unlimited top-tier leads (99% close rate)","Custom industry keyword targeting","Highest priority AI compute & alerts","Full executive finance, legal & 3-day notice suite"]
    ]
  },
  ja: {
    authT: "👤 会員登録 / ログイン（月15件まで完全リスト無料）", uN: "お名前 / ニックネーム", uE: "メールアドレス（更新3日前通知用）",
    adTxt: "広告配信・10%分配規約・返金不可・更新3日前通知に同意します。", btnIn: "ログイン / 登録", btnCl: "閉じる",
    planSec: "💎 先行セール：6つのUSD商業プラン（定価取消線・人数が増えるほど1人単価が割安）",
    freeBtn: "🎁 無料登録して受け取る", payBtn: p => PAY_ON ? `💳 PayPalで購読 ${p}/月` : `⏳ PayPal予約 (${p}/月)`,
    pNames: ["🎁 無料体験プラン","🚀 プラン1：セールス起動","⚡ プラン2：エリート突破","🔥 プラン3：動画成約プロ","💎 プラン4：エース組織戦隊","🏢 プラン5：企業10名印鈔版","👑 プラン6：グローバル総裁版"],
    pUnits: ["1人 $0","1人 $49.9/月","1人あたり $49.95/月","1人あたり $66.63/月","1人あたり $59.98/月","10名枠 1人 $39.99/月","25名枠 1人 $19.99/月"],
    pSeats: ["1名｜毎日1件(月15件まで)","1名｜月60件｜動画なし","2名｜月120件｜動画なし","3名｜月250件＋動画20本","5名｜月500件＋動画30本","10名｜月1200件＋動画40本","25名｜無制限リスト＋動画50本"],
    perks: [
      ["ログイン不要で毎日一部ヒントを閲覧","ログイン＆広告同意で毎日1件完全版(月15件)","5ヶ国語インターフェース無料切替","ショート動画台本1本無料お試し","10%分配トラッキングコード付与","クラウドデータ永続保存"],
      ["定価$69.9→先行$49.9/月($20お得)","成約率83%の厳選リスト月60件解除","5ヶ国語アプローチ文を標準搭載","1日15分の作業で1件成約すれば元が取れる","動画台本1本無料お試し付き","CSV出力＆10%分配ボーナス対応"],
      ["定価$129.9→2名枠で1人$49.95","月120件(成約率86%)へリスト倍増","課題解決型トークで返信率大幅アップ","フォローアップ段階リマインダー","5ヶ国語で海外市場へ即展開","毎週最新の成約トーク集を自動更新"],
      ["定価$239.9→3名枠で1人$66.63","月20本のショート動画台本を解除(追加料金なし)","冒頭3秒フック＆反論処理スクリプト","月250件(成約率90%)＋動画集客の両輪","5ヶ国語動画台本で外注費ゼロ","1件の追加成約で利益が倍増"],
      ["定価$379.9→5名枠で1人$59.98","月30本のショート動画台本で毎日投稿","成約率94%・予算豊富な優良顧客月500件","チーム採用・リクルート専用トーク搭載","高スコア案件へ1時間早く優先アクセス","5名独立アカウントで進捗一元管理"],
      ["定価$499.9→10名枠で1人$39.99","月40本のショート動画台本でSNS席巻","成約率97%・法人B2B案件月1,200件","1人1日$1.3未満で24時間AI営業を雇用","広告費・教育コストを90%削減","10%分配＆純利益70%財務CSV出力"],
      ["定価$511.9→25名枠で1人$19.99","月50本のショート動画台本を全社展開","成約率99%・最上位顧客リスト無制限","業界カスタムキーワード抽出対応","最優先AI演算＆リアルタイム通知","総裁級財務・法務・3日前通知完備"]
    ]
  },
  ko: {
    authT: "👤 회원 로그인 / 회원가입 (월 15건 무료 전체 리스트)", uN: "이름 / 닉네임", uE: "이메일 (결제 3일 전 알림 발송)",
    adTxt: "마케팅 수신, 10% 수익배분, 환불불가 및 결제 3일 전 알림에 동의합니다.", btnIn: "로그인 / 가입", btnCl: "닫기",
    planSec: "💎 얼리버드 특가: 6대 USD 비즈니스 플랜 (정가 취소선 · 인원이 많을수록 1인당 비용 절감)",
    freeBtn: "🎁 무료 가입하고 받기", payBtn: p => PAY_ON ? `💳 PayPal 구독 ${p}/월` : `⏳ PayPal 예약 (${p}/월)`,
    pNames: ["🎁 무료 체험판","🚀 플랜 1: 세일즈 스타트","⚡ 플랜 2: 엘리트 돌파","🔥 플랜 3: 올인원 숏폼 성약","💎 플랜 4: 에이스 조직 전대","🏢 플랜 5: 기업 10인 인쇄기","👑 플랜 6: 글로벌 총재 제국"],
    pUnits: ["1인 $0","1인 $49.9/월","1인당 $49.95/월","1인당 $66.63/월","1인당 $59.98/월","10인 기준 1인 $39.99/월","25인 기준 1인 $19.99/월"],
    pSeats: ["1명｜일 1건(월 15건 한도)","1명｜월 60건｜영상 미포함","2명｜월 120건｜영상 미포함","3명｜월 250건＋영상 20편","5명｜월 500건＋영상 30편","10명｜월 1200건＋영상 40편","25명｜무제한 리스트＋영상 50편"],
    perks: [
      ["로그인 없이 매일 일부 단서 미리보기","로그인 및 광고 동의 시 일 1건 전체 공개(월 15건)","5개국어 인터페이스 무료 전환","숏폼 대본 1편 무료 체험 증정","10% 수익배분 전용 추천코드 발급","클라우드 계정 데이터 영구 보관"],
      ["정가 $69.9 취소선 → 특가 $49.9/월 ($20 절약)","성약률 83% 정밀 고객 월 60건 잠금 해제","5개국어 영업 멘트 기본 탑재","하루 15분 투자, 1건만 성약해도 본전 회수","숏폼 대본 1편 무료 체험 포함","CSV 내보내기 및 10% 수익배분 적립"],
      ["정가 $129.9 취소선 → 2명 기준 1인 $49.95","월 120건(성약률 86%)으로 고객 DB 2배 확장","고객 페인포인트 공략 멘트로 답장률 급상승","단계별 팔로업 리마인더 제공","5개국어 전환으로 글로벌 시장 즉시 진출","매주 최신 고효율 영업 멘트 자동 업데이트"],
      ["정가 $239.9 취소선 → 3명 기준 1인 $66.63","월 20편 AI 숏폼 대본 잠금 해제 (추가 비용 없음)","초반 3초 후킹 및 거절 극복 스크립트","월 250건(성약률 90%) + 숏폼 유입 쌍끌이","5개국어 숏폼 대본으로 외주 제작비 절감","추가 1건 성약 시 순이익 즉시 배가"],
      ["정가 $379.9 취소선 → 5명 기준 1인 $59.98","월 30편 AI 숏폼 대본으로 매일 콘텐츠 발행","성약률 94% · 예산 충분한 진성 고객 월 500건","팀원 모집 및 리크루팅 전용 멘트 탑재","최신 고득점 고객 1시간 우선 선점권","5개 독립 계정으로 팀 실적 통합 관리"],
      ["정가 $499.9 취소선 → 10명 기준 1인 $39.99","월 40편 AI 숏폼 대본으로 업계 장악","성약률 97% · 기업 B2B 결재권자 월 1,200건","1인 하루 $1.3 미만으로 24시간 AI 영업사원 고용","광고비 및 신입 교육비 90% 대폭 절감","10% 수익배분 및 순이익 70% 재무 CSV 출력"],
      ["정가 $511.9 취소선 → 25명 기준 1인 $19.99","월 50편 AI 숏폼 대본 전사 무제한 활용","성약률 99% · 최상위 VVIP 고객 무제한 열람","맞춤형 산업 키워드 크롤링 방향 설정","최우선 AI 연산 및 실시간 알림 지원","총재급 재무·법무·결제 3일 전 알림 완비"]
    ]
  }
};

const origDraw = draw;
draw = function() {
  origDraw();
  const u = UI_I18N[lang] || UI_I18N.zh_tw;
  document.querySelector('#aModal h3').innerText = u.authT;
  document.getElementById('uName').placeholder = u.uN;
  document.getElementById('uEmail').placeholder = u.uE;
  document.querySelector('#aModal label').lastChild.textContent = ' ' + u.adTxt;
  document.querySelector('#aModal button.btn').innerText = u.btnIn;
  document.querySelectorAll('#aModal button')[1].innerText = u.btnCl;
  document.getElementById('planSec').innerText = u.planSec;

  document.getElementById('plans').innerHTML = PLANS.map((x, idx) => {
    const rateNum = x.r.replace(/[^0-9%]/g, '');
    const rateLabel = lang==='en' ? `${rateNum} Close Rate` : lang==='ja' ? `成約率 ${rateNum}` : lang==='ko' ? `성약률 ${rateNum}` : x.r;
    const perkList = (u.perks && u.perks[idx]) ? u.perks[idx] : x.k;
    return `<div class="box" style="border-color:${x.g?'#fbbf24':'#334155'};display:flex;flex-direction:column;justify-content:space-between">
      <div>
        <span class="rate">${rateLabel}</span><span class="unit">${u.pUnits[idx]}</span>
        <div style="margin-top:4px"><span class="tag">${u.pSeats[idx]}</span></div>
        <h3 style="margin-top:5px">${u.pNames[idx]}</h3>
        <div style="font-size:1.45rem;font-weight:800;color:#fbbf24">${x.o?'<span class="old">'+x.o+'</span>':''}${x.p} <small style="font-size:.75rem;color:#94a3b8">USD/mo</small></div>
        <ul class="pk">${perkList.map(i=>'<li>'+i+'</li>').join('')}</ul>
      </div>
      <button onclick="pay('${x.id}','${x.p}')" class="${x.g?'gold':'btn'}" style="width:100%">
        ${x.id==='free' ? u.freeBtn : u.payBtn(x.p)}
      </button>
    </div>`;
  }).join('');
};
draw();
