// 擴充 6 大方案標題、底部法律連結與動態文字的多語系字典（避免與 i18n_fix.js 衝突）
const EXTRA_I18N = {
  zh_tw: {
    planSecTitle: "💎 試賣期 6 大美金商業方案（原價劃掉，名額越多每人成本越低）",
    legalLinks: ["服務條款", "隱私權政策", "退款政策", "聯繫客服"],
    authModalTitle: "👤 會員登入/註冊（每月限15筆免費完整名單）",
    authNamePh: "姓名/暱稱",
    authEmailPh: "信箱(含扣款3天前通知)",
    authSaveBtn: "確認登入",
    authCloseBtn: "關閉",
    planTitles: [
      "免費體驗版",
      "方案一：業務啟動版",
      "方案二：菁英突破版",
      "方案三：全能影音成交版",
      "方案四：王牌組織戰隊版",
      "方案五：企業十人印鈔版",
      "方案六：全球總裁帝國版"
    ],
    freeBtn: "立即免費領取",
    subBtnPrefix: "預留 PayPal"
  },
  zh_cn: {
    planSecTitle: "💎 试卖期 6 大美金商业方案（原价划掉，名额越多每人成本越低）",
    legalLinks: ["服务条款", "隐私权政策", "退款政策", "联系客服"],
    authModalTitle: "👤 会员登录/注册（每月限15笔免费完整名单）",
    authNamePh: "姓名/昵称",
    authEmailPh: "邮箱(含扣款3天前通知)",
    authSaveBtn: "确认登录",
    authCloseBtn: "关闭",
    planTitles: [
      "免费体验版",
      "方案一：业务启动版",
      "方案二：精英突破版",
      "方案三：全能影音成交版",
      "方案四：王牌组织战队版",
      "方案五：企业十人印钞版",
      "方案六：全球总裁帝国版"
    ],
    freeBtn: "立即免费领取",
    subBtnPrefix: "预留 PayPal"
  },
  en: {
    planSecTitle: "💎 6 Early-Bird USD Business Plans (Strikethrough Discounts, Lower Cost Per Seat)",
    legalLinks: ["Terms of Service", "Privacy Policy", "Refund Policy", "Contact Support"],
    authModalTitle: "👤 Member Login / Sign Up (15 Free Full Leads/Mo)",
    authNamePh: "Name / Nickname",
    authEmailPh: "Email (3-day renewal notice included)",
    authSaveBtn: "Confirm Login",
    authCloseBtn: "Close",
    planTitles: [
      "Free Trial",
      "Plan 1: Sales Starter",
      "Plan 2: Elite Breakthrough",
      "Plan 3: All-in-One Video Closer",
      "Plan 4: Ace Team Edition",
      "Plan 5: Enterprise 10-Seat",
      "Plan 6: Global CEO Empire"
    ],
    freeBtn: "Claim Free Access",
    subBtnPrefix: "Reserve PayPal"
  },
  ja: {
    planSecTitle: "💎 先行セール6大USDビジネスプラン（定価割引・人数が多いほど割安）",
    legalLinks: ["利用規約", "プライバシーポリシー", "返金ポリシー", "お問い合わせ"],
    authModalTitle: "👤 会員ログイン/新規登録（毎月15件無料完全リスト）",
    authNamePh: "お名前/ニックネーム",
    authEmailPh: "メールアドレス（課金3日前通知）",
    authSaveBtn: "ログイン確定",
    authCloseBtn: "閉じる",
    planTitles: [
      "無料体験版",
      "プラン1：営業スタート版",
      "プラン2：エリート突破版",
      "プラン3：動画成約フル機能版",
      "プラン4：エースチーム戦隊版",
      "プラン5：法人10名収益版",
      "プラン6：グローバル総裁帝国版"
    ],
    freeBtn: "今すぐ無料で受け取る",
    subBtnPrefix: "PayPal予約"
  },
  ko: {
    planSecTitle: "💎 얼리버드 6대 USD 비즈니스 플랜 (정가 할인, 인원이 많을수록 인당 비용 절감)",
    legalLinks: ["이용약관", "개인정보처리방침", "환불정책", "고객문의"],
    authModalTitle: "👤 회원 로그인/가입 (매월 15건 무료 전체 리스트)",
    authNamePh: "이름/닉네임",
    authEmailPh: "이메일(결제 3일 전 알림 포함)",
    authSaveBtn: "로그인 확인",
    authCloseBtn: "닫기",
    planTitles: [
      "무료 체험판",
      "플랜 1: 비즈니스 스타터",
      "플랜 2: 엘리트 돌파판",
      "플랜 3: 올인원 영상 성약판",
      "플랜 4: 에이스 팀 전대판",
      "플랜 5: 기업 10인 수익판",
      "플랜 6: 글로벌 총재 제국판"
    ],
    freeBtn: "지금 무료로 받기",
    subBtnPrefix: "PayPal 예약"
  }
};

function applyExtraLang() {
  if (typeof applyFullLang === "function") {
    applyFullLang();
  }
  const ex = EXTRA_I18N[lang] || EXTRA_I18N.zh_tw;

  const planSec = document.getElementById("planSec");
  if (planSec) planSec.innerText = ex.planSecTitle;

  const ftLinks = document.querySelectorAll("#ftLinks a");
  ex.legalLinks.forEach((txt, idx) => {
    if (ftLinks[idx]) ftLinks[idx].innerText = txt;
  });

  const aModal = document.getElementById("aModal");
  if (aModal) {
    const h3 = aModal.querySelector("h3");
    if (h3) h3.innerText = ex.authModalTitle;
    const uName = document.getElementById("uName");
    const uEmail = document.getElementById("uEmail");
    if (uName) uName.placeholder = ex.authNamePh;
    if (uEmail) uEmail.placeholder = ex.authEmailPh;
    const btns = aModal.querySelectorAll("button");
    if (btns[0]) btns[0].innerText = ex.authSaveBtn;
    if (btns[1]) btns[1].innerText = ex.authCloseBtn;
  }

  // 翻譯動態產生的 6 大方案卡片標題與按鈕
  const cards = document.querySelectorAll("#plans > div");
  cards.forEach((card, idx) => {
    const titleEl = card.querySelector("h3, h4, b, strong");
    if (titleEl && ex.planTitles[idx]) {
      const iconMatch = titleEl.innerText.match(/^[^\u4e00-\u9fa5a-zA-Z0-9]+/);
      const prefix = iconMatch ? iconMatch[0] : "";
      titleEl.innerText = prefix + ex.planTitles[idx];
    }
    const btnEl = card.querySelector("button");
    if (btnEl) {
      if (idx === 0) {
        btnEl.innerText = "🎁 " + ex.freeBtn;
      } else {
        const priceMatch = btnEl.innerText.match(/\(\$[0-9.]+\/[^)]+\)/);
        const pricePart = priceMatch ? " " + priceMatch[0] : "";
        btnEl.innerText = "💳 " + ex.subBtnPrefix + pricePart;
      }
    }
  });
}

// 掛載到繪製流程與語言按鈕點擊事件
const prevDrawExtra = draw;
draw = function () {
  prevDrawExtra();
  applyExtraLang();
};
applyExtraLang();
