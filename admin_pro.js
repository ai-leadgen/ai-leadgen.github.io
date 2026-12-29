const adminModalIn = document.querySelector('#adminModal .modal-in');
adminModalIn.innerHTML = `
  <h3>⚙️ 老闆全能管理後台（財務 70% 淨利・10% 分潤・會員・法務・PayPal）</h3>
  <div id="adTabs" style="display:flex;flex-wrap:wrap;gap:5px;margin:10px 0;border-bottom:1px solid #334155;padding-bottom:8px">
    <button class="on" onclick="adTab('dash',this)">📊 總覽</button>
    <button onclick="adTab('mem',this)">👥 會員與3天提醒</button>
    <button onclick="adTab('fin',this)">💰 財務70%淨利</button>
    <button onclick="adTab('msg',this)">✉️ 聯繫訊息</button>
    <button onclick="adTab('ann',this)">📢 公告管理</button>
    <button onclick="adTab('pay',this)">💳 PayPal收款設定</button>
  </div>
  <div id="ab"></div>
  <button onclick="closeM('adminModal')" style="margin-top:10px;background:#475569">關閉後台</button>
`;

function adTab(t, btn){
  if(btn){
    document.querySelectorAll('#adTabs button').forEach(b=>b.classList.remove('on'));
    btn.classList.add('on');
  }
  const ms = JSON.parse(localStorage.getItem('ai_members')||'[]');
  const gross = deals.reduce((s,d)=>s+d.amt,0);
  const s10 = +(gross*0.1).toFixed(2), c20 = +(gross*0.2).toFixed(2), n70 = +(gross*0.7).toFixed(2);
  const el = document.getElementById('ab');

  if(t==='dash'){
    el.innerHTML = `<div class="box" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px">
      <div><small>總註冊會員</small><h3>${ms.length} 人</h3></div>
      <div><small>同意廣告行銷</small><h3>${ms.filter(m=>m.agree).length} 人</h3></div>
      <div><small>累計總成交額</small><h3 style="color:#38bdf8">$${gross}</h3></div>
      <div><small>10% 分潤成本</small><h3 style="color:#fbbf24">$${s10}</h3></div>
      <div><small>70% 目標淨利</small><h3 style="color:#4ade80">$${n70}</h3></div>
      <div><small>收款神隊友狀態</small><h3>${PAY_ON?'🟢 已開通':'🟡 預留中'}</h3></div>
    </div>`;
  } else if(t==='mem'){
    el.innerHTML = `<div class="box"><b>👥 會員名單與「扣款前 3 天提醒」操作</b><br><br>
      ${ms.length ? ms.map((m,i)=>`<div style="border-bottom:1px solid #334155;padding:6px 0">
        ${i+1}. <b>${m.name}</b> (${m.email}) | 碼:<code>${m.code}</code><br>
        <small style="color:#fbbf24">⏰ 3天前提醒日：${m.rem} ｜ 下期扣款日：${m.nxt}</small>
        <button class="btn" style="padding:3px 8px;font-size:.75rem;margin-left:6px" onclick="cp('【AI獲客神隊友續訂提醒】親愛的 ${m.name} 您好，您的訂閱將於 ${m.nxt} 自動續訂扣款，如需取消下期請於扣款前聯繫我們。','✅ 已複製3天前提醒信！')">複製提醒信</button>
        <button style="padding:3px 8px;font-size:.75rem;background:#dc2626" onclick="delMem(${i})">刪除</button>
      </div>`).join('') : '尚無註冊會員'}</div>`;
  } else if(t==='fin'){
    el.innerHTML = `<div class="box">
      <b>💰 成本與 70% 淨利試算（總營收 $${gross} － 10%分潤 $${s10} － 20%營運 $${c20} ＝ 70%淨利 $${n70}）</b><br>
      <div style="margin:8px 0">
        <input id="adAmt" class="sm" type="number" placeholder="手動入帳金額(USD)">
        <input id="adNote" class="sm" placeholder="備註">
        <button class="btn" onclick="adAddDeal()">+ 新增入帳</button>
        <button class="gold" onclick="csv()">📥 匯出 CSV</button>
      </div>
      ${deals.length ? deals.map((d,i)=>`<div style="font-size:.82rem;border-top:1px solid #334155;padding:4px 0">[${d.time}] ${d.user} <b>$${d.amt}</b> → 分潤$${d.s10} / 淨利$${d.n70} (${d.note}) <a style="color:#f87171;cursor:pointer" onclick="delDeal(${i})">[刪]</a></div>`).join('') : '尚無財務紀錄'}
    </div>`;
  } else if(t==='msg'){
    el.innerHTML = `<div class="box"><b>✉️ 客戶聯繫訊息中心</b><br><br>
      ${msgs.length ? msgs.map((m,i)=>`<div style="border-bottom:1px solid #334155;padding:6px 0"><span class="tag">${m.cat}</span> <b>${m.sub}</b> (${m.em}) - ${m.time}<br>${m.body} <button style="padding:2px 6px;font-size:.75rem;background:#dc2626" onclick="delMsg(${i})">刪除</button></div>`).join('') : '目前無新訊息'}</div>`;
  } else if(t==='ann'){
    el.innerHTML = `<div class="box"><b>📢 發布新系統公告</b>
      <input id="newAt" placeholder="公告標題"><textarea id="newAb" rows="2" placeholder="公告內容"></textarea>
      <button class="btn" onclick="adAddAnn()">立即發布</button></div>`;
  } else if(t==='pay'){
    const savedUrl = localStorage.getItem('paypal_custom_url') || 'https://paypal.com';
    el.innerHTML = `<div class="box"><b>💳 PayPal 收款神隊友設定</b><br>
      <small style="color:#94a3b8">貼上您的 PayPal 訂閱收款網址，準備好收費時點擊下方按鈕即可全站開通：</small>
      <input id="ppUrl" value="${savedUrl}" placeholder="貼上 PayPal 收款連結">
      <button class="btn" onclick="savePpUrl()">儲存收款網址</button>
      <button class="gold" onclick="togglePp()" style="margin-left:6px">${PAY_ON?'🔴 關閉收款（切回預留模式）':'🟢 正式開通 PayPal 收款'}</button>
      <p style="margin-top:8px;font-size:.85rem">目前狀態：<b>${PAY_ON?'🟢 正式收費營業中':'🟡 預留建置中（尚未對外扣款）'}</b></p>
    </div>`;
  }
}

function delMem(i){ const ms=JSON.parse(localStorage.getItem('ai_members')||'[]'); ms.splice(i,1); localStorage.setItem('ai_members',JSON.stringify(ms)); adTab('mem'); }
function adAddDeal(){ const a=parseFloat(document.getElementById('adAmt').value), n=document.getElementById('adNote').value; if(!a) return; deals.unshift({user:'後台入帳',amt:a,s10:+(a*0.1).toFixed(2),c20:+(a*0.2).toFixed(2),n70:+(a*0.7).toFixed(2),note:n,time:new Date().toLocaleString()}); localStorage.setItem('ai_deals',JSON.stringify(deals)); adTab('fin'); }
function delDeal(i){ deals.splice(i,1); localStorage.setItem('ai_deals',JSON.stringify(deals)); adTab('fin'); }
function delMsg(i){ msgs.splice(i,1); localStorage.setItem('ai_msgs',JSON.stringify(msgs)); adTab('msg'); }
function adAddAnn(){ const t=document.getElementById('newAt').value.trim(), b=document.getElementById('newAb').value.trim(); if(!t||!b) return; anns.unshift({time:new Date().toISOString().slice(0,10),title:t,body:b}); localStorage.setItem('ai_anns',JSON.stringify(anns)); alert('✅ 公告已更新！'); }
function savePpUrl(){ localStorage.setItem('paypal_custom_url', document.getElementById('ppUrl').value.trim()); alert('✅ PayPal 收款網址已儲存！'); }
function togglePp(){ PAY_ON=!PAY_ON; localStorage.setItem('pay_on',PAY_ON?'1':'0'); draw(); adTab('pay'); }
pay = function(id,p){ if(id==='free') return openM('aModal'); if(!PAY_ON) return alert('⏳ PayPal 收款神隊友尚未開通\n方案：'+p+' USD/月（已預留連結，目前不扣款）'); window.open(localStorage.getItem('paypal_custom_url')||'https://paypal.com'); };
tab = adTab;
