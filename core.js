function pay(id,p){
  if(id==='free') return openM('aModal');
  if(!PAY_ON) return alert('⏳ PayPal 尚未開通\n方案：'+p+' USD/月（已預留連結）');
  window.open('https://paypal.com','_blank');
}

document.getElementById('plans').innerHTML = PLANS.map(x => `
  <div class="box" style="border-color:${x.g?'#fbbf24':'#334155'};display:flex;flex-direction:column;justify-content:space-between">
    <div>
      <span class="rate">${x.r}</span><span class="unit">${x.u}</span>
      <div style="margin-top:4px"><span class="tag">${x.s}</span></div>
      <h3 style="margin-top:5px">${x.n}</h3>
      <div style="font-size:1.45rem;font-weight:800;color:#fbbf24">${x.o?'<span class="old">'+x.o+'</span>':''}${x.p} <small style="font-size:.75rem;color:#94a3b8">USD/月</small></div>
      <ul class="pk">${x.k.map(i=>'<li>'+i+'</li>').join('')}</ul>
    </div>
    <button onclick="pay('${x.id}','${x.p}')" class="${x.g?'gold':'btn'}" style="width:100%">
      ${x.id==='free'?'🎁 註冊免費領取':(PAY_ON?'💳 PayPal 訂閱 '+x.p+'/月':'⏳ 預留 PayPal ('+x.p+'/月)')}
    </button>
  </div>`).join('');

let lang='zh_tw', leads=[], user=JSON.parse(localStorage.getItem('ai_user')||'null');
let vip=parseInt(localStorage.getItem('vip')||'0'), vUsed=parseInt(localStorage.getItem('vu')||'0'), fUsed=parseInt(localStorage.getItem('fu')||'0');
let deals=JSON.parse(localStorage.getItem('ai_deals')||'[]'), msgs=JSON.parse(localStorage.getItem('ai_msgs')||'[]');
let anns=JSON.parse(localStorage.getItem('ai_anns')||'[{"time":"2026-12-29","title":"🎉 試賣期啟動！","body":"免費登入每月限15筆完整名單；10%分潤計入成本，目標淨利70%。"}]');

function sync(){
  if(user) document.getElementById('authBtn').innerText='👤 '+user.name;
  const mv = vip>0 ? vip : 1;
  document.getElementById('vq').innerText = vip>0 ? `🎬 短影音配額：已用 ${vUsed}/${mv} 部` : `免費試用剩餘：${Math.max(0,1-vUsed)} 部（$199.9以上享20~50部/月）`;
  if(vip>0) document.getElementById('st').innerText = `✅ 已解鎖(影片${vip}部/月)`;
}

function cp(t,m='✅ 已一鍵複製！'){ navigator.clipboard.writeText(t); alert(m); }
function cpCode(){ cp('推薦碼：'+(user?user.code:'請先註冊')+' | '+location.href,'✅ 已複製推廣碼與網址！'); }
function cpVid(){ const t=document.getElementById('vout').innerText.trim(); t?cp(t,'✅ 已複製腳本！'):alert('請先生成腳本'); }
function openM(id){ document.getElementById(id).style.display='block'; }
function closeM(id){ document.getElementById(id).style.display='none'; }
function openAnn(){
  document.getElementById('annList').innerHTML = anns.map(a=>`<div class="box"><small style="color:#38bdf8">${a.time}</small><h4>${a.title}</h4><p>${a.body}</p></div>`).join('');
  openM('annModal');
}

function sendMsg(){
  const em=document.getElementById('cEm').value.trim(), sub=document.getElementById('cSub').value.trim(), body=document.getElementById('cMsg').value.trim();
  if(!em||!sub||!body) return alert('請填寫完整');
  msgs.unshift({cat:document.getElementById('cCat').value,em,sub,body,time:new Date().toLocaleString()});
  localStorage.setItem('ai_msgs',JSON.stringify(msgs)); closeM('cModal'); alert('✅ 已送出！');
}

function saveUser(){
  const name=document.getElementById('uName').value.trim(), email=document.getElementById('uEmail').value.trim();
  if(!name||!email) return alert('請填寫姓名與信箱');
  if(!document.getElementById('adOk').checked) return alert('需勾選同意廣告與10%分潤條款');
  const rem=new Date(Date.now()+27*86400000).toISOString().slice(0,10), nxt=new Date(Date.now()+30*86400000).toISOString().slice(0,10);
  user={name,email,agree:true,rem,nxt,code:'REF-'+Math.floor(1000+Math.random()*9000),time:new Date().toLocaleString()};
  localStorage.setItem('ai_user',JSON.stringify(user));
  const ms=JSON.parse(localStorage.getItem('ai_members')||'[]'); ms.push(user); localStorage.setItem('ai_members',JSON.stringify(ms));
  closeM('aModal'); sync(); draw(); alert('✅ 登入成功！分潤碼【'+user.code+'】，每月限15筆免費完整名單。');
}

function unlock(){
  const v=document.getElementById('key').value.trim().toUpperCase();
  if(v==='VIP888'||v==='VIP50') vip=50; else if(v==='VIP40') vip=40; else if(v==='VIP30') vip=30; else if(v==='VIP20') vip=20;
  else return alert('無效金鑰 (測試: VIP20/VIP30/VIP40/VIP888)');
  localStorage.setItem('vip',vip); sync(); draw();
}

const T={
  zh_tw:{h:'24H 全球 AI 自動獲客與短影音成交系統',c:'一鍵複製話術',u:'前往發問頁',lr:'🔒 登入並同意廣告，看今日第1筆完整資料',lv:'🔒 免費版每月限15筆，升級解鎖更多',f1:'服務條款',f2:'隱私權政策',f3:'退款政策',f4:'會員方案'},
  zh_cn:{h:'24H 全球 AI 自动获客与短视频成交系统',c:'一键复制话术',u:'前往提问页',lr:'🔒 登录并同意广告，看今日第1笔完整资料',lv:'🔒 免费版每月限15笔，升级解锁更多',f1:'服务条款',f2:'隐私权政策',f3:'退款政策',f4:'会员方案'},
  en:{h:'24/7 Global AI Lead Gen & Short-Video System',c:'Copy Pitch',u:'View Post',lr:'🔒 Login & agree to ads for today\'s 1st lead',lv:'🔒 Free: 15/mo max. Upgrade for more',f1:'Terms of Service',f2:'Privacy Policy',f3:'Refund Policy',f4:'Plans'},
  ja:{h:'24時間稼働 AI見込み客獲得＆ショート動画成約システム',c:'コピー',u:'投稿を見る',lr:'🔒 ログイン＆広告同意で本日の1件目を表示',lv:'🔒 無料枠は月15件まで。有料で拡張',f1:'利用規約',f2:'プライバシーポリシー',f3:'返金ポリシー',f4:'料金プラン'},
  ko:{h:'24시간 AI 자동 고객 발굴 및 숏폼 세일즈 시스템',c:'멘트 복사',u:'원문 보기',lr:'🔒 로그인 및 광고 동의 시 오늘 1건 공개',lv:'🔒 무료 월 15건 제한. 업그레이드',f1:'이용약관',f2:'개인정보처리방침',f3:'환불정책',f4:'요금제'}
};

document.querySelectorAll('#langs button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('#langs button').forEach(x=>x.classList.remove('on'));
  b.classList.add('on'); lang=b.dataset.l; draw();
});

function cpLead(btn,txt){
  if(vip===0){
    if(fUsed>=15) return alert('⚠️ 本月免費15筆額度已滿，請升級方案！');
    fUsed++; localStorage.setItem('fu',fUsed);
  }
  navigator.clipboard.writeText(txt);
  btn.innerText = vip>0 ? '✅ 已複製' : `✅ 已複製(${fUsed}/15)`;
}

function draw(){
  const t = T[lang];
  document.getElementById('h1').innerText = t.h;
  const ft = document.getElementById('ftLinks');
  if(ft) ft.innerHTML = `<a onclick="legal('tos')">${t.f1}</a> | <a onclick="legal('privacy')">${t.f2}</a> | <a onclick="legal('refund')">${t.f3}</a> | <a href="#planSec">${t.f4}</a>`;
  document.getElementById('list').innerHTML = leads.map((x,i)=>{
    const ok = vip>0 || (i===0 && user && user.agree && fUsed<15);
    const txt = x[lang] || x.zh_tw || x.en;
    return `<div class="box"><small style="color:#38bdf8">🔥 #${i+1} 成交率 ${vip>0?'83%~99%':'80%'} (${x.score}/100)</small><h4>${x.title}</h4>
    <p style="margin:6px 0">${ok?txt:txt.slice(0,18)+'......（局部線索，登入看完整資料）'}</p>
    ${ok?`<button class="btn" onclick='cpLead(this,${JSON.stringify(txt)})'>${t.c}</button> <a href="${x.url}" target="_blank" style="color:#38bdf8;margin-left:8px">${t.u}</a>`
        :`<button class="gold" onclick="${i===0?"openM('aModal')":"document.getElementById('planSec').scrollIntoView()"}">${i===0?t.lr:t.lv}</button>`}</div>`;
  }).join('');
}

function vid(){
  const mv = vip>0 ? vip : 1;
  if(vUsed>=mv){
    alert(vip>0 ? `⚠️ 本月${mv}部短影音配額已用完` : '⚠️ 1部免費試用已用完，$199.9以上方案享20~50部/月');
    document.getElementById('planSec').scrollIntoView(); return;
  }
  vUsed++; localStorage.setItem('vu',vUsed); sync();
  const p = leads[0] ? leads[0].title : '找不到精準客戶';
  document.getElementById('vout').innerText = `【0-3秒鉤子】還在盲目找客？先看「${p}」\n【4-15秒痛點】用AI篩選高意願買家＋五國語言話術，省下無效跟進。\n【16-30秒引導】點擊主頁領取今日高成交名單，試賣期名額有限！`;
}

function logDeal(){
  const amt=parseFloat(document.getElementById('dAmt').value), note=document.getElementById('dNote').value.trim();
  if(!amt||amt<=0) return alert('請輸入有效金額');
  const s10=+(amt*0.1).toFixed(2), c20=+(amt*0.2).toFixed(2), n70=+(amt*0.7).toFixed(2);
  deals.unshift({user:user?user.name+'('+user.code+')':'訪客',amt,s10,c20,n70,note,time:new Date().toLocaleString()});
  localStorage.setItem('ai_deals',JSON.stringify(deals));
  document.getElementById('dMsg').innerText = `✅ 成交 $${amt}｜10%分潤成本 $${s10}｜20%營運 $${c20}｜70%淨利 $${n70}`;
}

function shr(p){
  const u=encodeURIComponent(location.href), m=encodeURIComponent('🚀【AI獲客神隊友】五國語言＋高成交名單，試賣期原價劃掉特惠，免費登入每月限15筆完整名單：');
  if(p==='line') window.open('https://line.me');
  else if(p==='fb') window.open('https://facebook.com');
  else if(p==='x') window.open('https://twitter.com');
  else if(p==='wa') window.open('https://whatsapp.com');
  else cp(decodeURIComponent(m)+' '+location.href,'✅ 已一鍵複製獲利分享文案！');
}

function legal(type){
  const L={
    zh_tw:{tos:{t:'服務條款',b:'1. 提供AI情報過濾、五國話術與短影音腳本。\n2. 免費版每月限15筆完整名單。\n3. 10%分潤納入成本計算，目標淨利70%。'},privacy:{t:'隱私權政策',b:'1. 僅留存註冊姓名、信箱與廣告同意紀錄，絕不無故出售。'},refund:{t:'退款與續訂政策',b:'1. 自動扣款前3天發送通知，隨時可取消下期。\n2. 已付月費概不退費（No Refunds）。'}},
    zh_cn:{tos:{t:'服务条款',b:'1. 提供AI情报过滤与五国话术。\n2. 免费版每月限15笔完整名单。\n3. 10%分润纳入成本，目标净利70%。'},privacy:{t:'隐私权政策',b:'1. 仅留存注册姓名、邮箱与广告同意记录。'},refund:{t:'退款与续订政策',b:'1. 扣款前3天提醒，可随时取消下期。\n2. 已付月费概不退费（No Refunds）。'}},
    en:{tos:{t:'Terms of Service',b:'1. AI lead filtering, 5-language scripts & short-video scripts.\n2. Free tier: 15 full leads/month max.\n3. 10% profit share factored into cost (70% net margin target).'},privacy:{t:'Privacy Policy',b:'1. Stores only name, email, and opt-in consent.'},refund:{t:'Refund Policy',b:'1. Renewal reminder 3 days prior. Cancel anytime.\n2. No refunds on paid fees.'}},
    ja:{tos:{t:'利用規約',b:'1. AI抽出・5言語トーク・動画台本を提供。\n2. 無料枠は月15件まで。\n3. 10%分配を原価計算に含めます（純利益70%目標）。'},privacy:{t:'プライバシーポリシー',b:'1. 氏名・メール・同意履歴のみ保持します。'},refund:{t:'返金ポリシー',b:'1. 更新3日前に通知。\n2. 返金不可（No Refunds）。'}},
    ko:{tos:{t:'이용약관',b:'1. AI 필터링·5개국어 멘트·숏폼 대본 제공.\n2. 무료 월 15건 제한.\n3. 10% 수익배분 원가 반영(순이익 70% 목표).'},privacy:{t:'개인정보처리방침',b:'1. 이름·이메일·동의 기록만 보관합니다.'},refund:{t:'환불정책',b:'1. 결제 3일 전 알림.\n2. 환불 불가(No Refunds).'}}
  };
  const d=(L[lang]||L.zh_tw)[type]; document.getElementById('lt').innerText=d.t; document.getElementById('lb').innerText=d.b; openM('lModal');
}

function openAdmin(){ if(prompt('管理員密碼 (預設: ADMIN888)：')!=='ADMIN888') return alert('密碼錯誤'); openM('adminModal'); tab('dash'); }
function csv(){
  const rows=[['Time','User','Deal','Share10','Ops20','Net70','Note'],...deals.map(d=>[d.time,d.user,d.amt,d.s10,d.c20,d.n70,d.note])];
  const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.join(',')).join('\n')],{type:'text/csv'})); a.download='finance-70net.csv'; a.click();
}

function tab(t){
  const ms=JSON.parse(localStorage.getItem('ai_members')||'[]'), gross=deals.reduce((s,d)=>s+d.amt,0);
  const s10=+(gross*0.1).toFixed(2), c20=+(gross*0.2).toFixed(2), n70=+(gross*0.7).toFixed(2), el=document.getElementById('ab');
  if(t==='dash') el.innerHTML=`<div class="box">會員：<b>${ms.length}</b>｜同意廣告：<b>${ms.filter(m=>m.agree).length}</b>｜總成交：<b>$${gross}</b>｜10%分潤：<b style="color:#fbbf24">$${s10}</b>｜70%淨利：<b style="color:#4ade80">$${n70}</b></div>`;
  else if(t==='mem') el.innerHTML=`<div class="box">${ms.map((m,i)=>`${i+1}. ${m.name}(${m.email}) | 碼:${m.code} | 提醒:${m.rem} | 扣款:${m.nxt}`).join('<br>')||'尚無會員'}</div>`;
  else if(t==='fin') el.innerHTML=`<div class="box">總營收 <b>$${gross}</b> － 10%分潤 <b>$${s10}</b> － 20%營運 <b>$${c20}</b> ＝ <b>70%淨利 $${n70}</b> <button class="gold" onclick="csv()">📥匯出CSV</button><hr style="margin:6px 0;border-color:#334155">${deals.map(d=>`[${d.time}] ${d.user} $${d.amt} → 分潤$${d.s10} / 淨利$${d.n70}`).join('<br>')||'無紀錄'}</div>`;
  else if(t==='msg') el.innerHTML=`<div class="box">${msgs.map(m=>`[${m.cat}] <b>${m.sub}</b>(${m.em}): ${m.body}`).join('<br>')||'無訊息'}</div>`;
  else if(t==='ann') el.innerHTML=`<div class="box"><input id="at" placeholder="標題"><textarea id="ab2" placeholder="內容"></textarea><button class="btn" onclick="anns.unshift({time:new Date().toLocaleDateString(),title:document.getElementById('at').value,body:document.getElementById('ab2').value});localStorage.setItem('ai_anns',JSON.stringify(anns));alert('✅已發布')">發布</button></div>`;
  else if(t==='pay') el.innerHTML=`<div class="box">PayPal 預設：https://paypal.com｜狀態：<b>${PAY_ON?'🟢已開通':'🟡預留未開通'}</b> <button class="gold" onclick="PAY_ON=!PAY_ON;localStorage.setItem('pay_on',PAY_ON?'1':'0');tab('pay')">切換開關</button></div>`;
}

sync(); draw();
fetch('leads.json?t='+Date.now()).then(r=>r.json()).then(d=>{
  leads=d.leads||[];
  document.getElementById('tm').innerText='🟢 雲端同步時間：'+new Date(d.updated_at*1000).toLocaleString();
  draw();
});
