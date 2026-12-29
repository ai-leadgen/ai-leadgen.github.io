import React, { useState } from 'react';
import {
  User,
  Database,
  Download,
  Trash2,
  AlertTriangle,
  CheckCircle2,
  Clock,
  CreditCard,
  ShieldAlert,
  RefreshCw,
  Save,
} from 'lucide-react';

// 預留五國語言翻譯介面（未來可直接替換為全站 i18n hook）
const labels = {
  pageTitle: '會員中心與資料管理',
  tabAccount: '我的帳戶與額度',
  tabData: '我的資料與隱私',
  profileSection: '個人基本資料',
  displayName: '顯示名稱',
  email: '電子郵件',
  phone: '聯絡電話（選填）',
  address: '通訊地址（選填）',
  lastUpdated: '最後更新日期',
  saveBtn: '儲存變更',
  savedToast: '個人資料已更新',
  usageSection: '方案與使用額度',
  currentPlan: '目前方案：標準會員',
  dailyQuota: '今日剩餘額度',
  monthlyQuota: '本月剩餘額度',
  resetNote: '重置時間依台灣時間（UTC+8）計算',
  voiceAddons: '語音加購時數',
  noAddons: '目前沒有已啟用的加購分鐘數',
  addonRules: [
    '語音功能每日使用上限為 90 分鐘（依方案規則調整）。',
    '加購分鐘數於付款成功後 30 天內有效。',
    '已付款且未到期的加購分鐘數，不會因取消訂閱而立即失效。',
    '文字對話額度仍依您所屬方案之訊息上限計算。',
  ],
  manageBilling: '管理訂閱與付款紀錄',
  syncSection: '帳號雲端同步狀態',
  syncStatusOk: '雲端帳號資料已同步（自動儲存，無需手動操作）',
  syncDesc:
    '在支援的裝置登入同一組會員帳號，即可存取已同意儲存的雲端資料。未綁定帳號之本機匿名資料僅保留於原裝置，不會自動合併。',
  exportSection: '匯出我的資料',
  exportDesc:
    '下載您的雲端帳號紀錄與設定之 JSON 備份檔。此操作僅供個人離線備份，不會同步或覆蓋其他裝置資料。',
  exportBtn: '下載 JSON 備份檔',
  dangerZone: '危險區域',
  clearRecordsTitle: '清除雲端歷史紀錄',
  clearRecordsDesc: '永久移除雲端儲存的使用紀錄，此動作無法復原。',
  clearRecordsBtn: '清除全部紀錄',
  deleteAccountTitle: '永久刪除帳號',
  deleteAccountDesc:
    '您的帳號、雲端資料與會員資格將被永久刪除且無法復原。依法規需保留之帳務與發票紀錄不在此限。',
  deleteAccountBtn: '刪除我的帳號',
  confirmText: '請再次點擊以確認執行此不可逆操作',
};

export default function MemberCenter() {
  // 分頁切換：'account' | 'data'
  const [activeTab, setActiveTab] = useState<'account' | 'data'>('account');

  // 會員表單狀態
  const [displayName, setDisplayName] = useState('管理帳號');
  const [email] = useState('saylifeai@gmail.com');
  const [countryCode, setCountryCode] = useState('+886');
  const [phone, setPhone] = useState('0938 444 321');
  const [address, setAddress] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // 額度狀態（已修正載入完成後的狀態顯示，不再殘留 Loading）
  const [usage] = useState({
    dailyRemaining: 5,
    dailyTotal: 5,
    dailyReset: '2026-12-31 00:00',
    monthlyRemaining: 60,
    monthlyTotal: 60,
    monthlyReset: '2027-01-01 00:00',
    voiceAddonMinutes: 0,
  });

  // 危險操作二次確認狀態
  const [confirmClear, setConfirmClear] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveSuccess(false);
    setTimeout(() => {
      setIsSaving(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }, 500);
  };

  const handleExportJson = () => {
    const backupData = {
      exportedAt: new Date().toISOString(),
      profile: { displayName, email, phone: `${countryCode} ${phone}`, address },
      usage,
    };
    const blob = new Blob([JSON.stringify(backupData, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `member-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#141210] text-[#F3EFEA] px-4 py-6 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* 頁面標題 */}
        <header className="border-b border-[#2C2620] pb-4">
          <h1 className="text-2xl font-bold tracking-wide text-[#F5EFE6]">
            {labels.pageTitle}
          </h1>
        </header>

        {/* 手機友善分頁切換列 */}
        <nav className="grid grid-cols-2 gap-2 p-1 bg-[#1D1915] rounded-xl border border-[#2E2720]">
          <button
            type="button"
            onClick={() => setActiveTab('account')}
            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'account'
                ? 'bg-[#B85D19] text-white shadow-md'
                : 'text-[#A89F94] hover:text-[#F3EFEA]'
            }`}
          >
            <User className="w-4 h-4" />
            <span>{labels.tabAccount}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('data')}
            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'data'
                ? 'bg-[#B85D19] text-white shadow-md'
                : 'text-[#A89F94] hover:text-[#F3EFEA]'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>{labels.tabData}</span>
          </button>
        </nav>

        {/* 分頁一：我的帳戶與額度 */}
        {activeTab === 'account' && (
          <div className="space-y-6">
            {/* 個人基本資料卡片 */}
            <form
              onSubmit={handleSaveProfile}
              className="bg-[#1B1814] border border-[#2E2720] rounded-2xl p-5 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-[#E5C07B]">
                  {labels.profileSection}
                </h2>
                <span className="text-xs text-[#8C8277]">
                  {labels.lastUpdated}: 2026/12/30
                </span>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-[#A89F94] mb-1">
                    {labels.displayName}
                  </label>
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="w-full bg-[#12100E] border border-[#332C24] rounded-xl px-3.5 py-2.5 text-sm text-[#F3EFEA] focus:outline-none focus:border-[#D48C46]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#A89F94] mb-1">
                    {labels.email}
                  </label>
                  <input
                    type="email"
                    value={email}
                    disabled
                    className="w-full bg-[#12100E]/60 border border-[#2A241E] rounded-xl px-3.5 py-2.5 text-sm text-[#8C8277] cursor-not-allowed"
                  />
                </div>

                <div>
                  <label className="block text-xs text-[#A89F94] mb-1">
                    {labels.phone}
                  </label>
                  <div className="flex gap-2">
                    <select
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="bg-[#12100E] border border-[#332C24] rounded-xl px-3 py-2.5 text-sm text-[#F3EFEA] focus:outline-none focus:border-[#D48C46]"
                    >
                      <option value="+886">TW +886</option>
                      <option value="+852">HK +852</option>
                      <option value="+81">JP +81</option>
                      <option value="+1">US +1</option>
                    </select>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="flex-1 bg-[#12100E] border border-[#332C24] rounded-xl px-3.5 py-2.5 text-sm text-[#F3EFEA] focus:outline-none focus:border-[#D48C46]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-[#A89F94] mb-1">
                    {labels.address}
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="選填"
                    className="w-full bg-[#12100E] border border-[#332C24] rounded-xl px-3.5 py-2.5 text-sm text-[#F3EFEA] focus:outline-none focus:border-[#D48C46]"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between gap-3">
                {saveSuccess ? (
                  <span className="flex items-center gap-1.5 text-xs text-emerald-400">
                    <CheckCircle2 className="w-4 h-4" />
                    {labels.savedToast}
                  </span>
                ) : (
                  <span />
                )}
                <button
                  type="submit"
                  disabled={isSaving}
                  className="flex items-center justify-center gap-2 bg-[#B85D19] hover:bg-[#CC6A21] text-white font-medium text-sm px-6 py-2.5 rounded-xl transition-colors w-full sm:w-auto"
                >
                  <Save className="w-4 h-4" />
                  <span>{labels.saveBtn}</span>
                </button>
              </div>
            </form>

            {/* 方案與使用額度卡片 */}
            <section className="bg-[#1B1814] border border-[#2E2720] rounded-2xl p-5 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-semibold text-[#E5C07B]">
                  {labels.usageSection}
                </h2>
                <span className="text-xs px-2.5 py-1 rounded-full bg-[#2B2219] text-[#E5C07B] border border-[#4A3826]">
                  {labels.currentPlan}
                </span>
              </div>

              {/* 額度進度條 */}
          
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                  <div className="flex justify-between text-sm">
                    <span className="text-[#A89F94]">{labels.dailyQuota}</span>
                    <span className="font-semibold text-[#F3EFEA]">
                      {usage.dailyRemaining} / {usage.dailyTotal}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-[#25201A] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#D48C46] rounded-full"
                      style={{
                        width: `${(usage.dailyRemaining / usage.dailyTotal) * 100}%`,
                      }}
                    />
                  </div>
                  <p className="text-xs text-[#8C8277] flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>重置：{usage.dailyReset}</span>
                  </p>
                </div>

                <div className="bg-[#12100E] border border-[#2A241E] rounded-xl p-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#A89F94]">{labels.monthlyQuota}</span>
                    <span className="font-semibold text-[#F3EFEA]">
                      {usage.monthlyRemaining} / {usage.monthlyTotal}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-[#25201A] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#E5C07B] rounded-full"
                      style={{
                        width: `${(usage.monthlyRemaining / usage.monthlyTotal) * 100}%`,
                      }}
                    />
                  </div>
                  <p className="text-xs text-[#8C8277] flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>重置：{usage.monthlyReset}</span>
                  309 |   </p>
310 | </div>
311 | </div>   <-- 【把這一行（第 311 行）刪掉】

              {/* 語音加購與規則 */}
              <div className="bg-[#12100E] border border-[#2A241E] rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[#F3EFEA]">
                    {labels.voiceAddons}
                  </span>
                  <span className="text-xs text-[#A89F94]">
                    {labels.noAddons}
                  </span>
                </div>
                <ul className="space-y-1.5 text-xs text-[#8C8277] list-disc pl-4">
                  {labels.addonRules.map((rule, idx) => (
                    <li key={idx}>{rule}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  className="flex items-center justify-center gap-2 bg-[#26211B] hover:bg-[#322B23] border border-[#3D342A] text-[#E5C07B] text-sm font-medium px-4 py-2.5 rounded-xl transition-colors w-full sm:w-auto"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>{labels.manageBilling}</span>
                </button>
              </div>
            </section>
          </div>
        )}

        {/* 分頁二：我的資料與隱私 */}
        {activeTab === 'data' && (
          <div className="space-y-6">
            {/* 帳號同步狀態 */}
            <section className="bg-[#1B1814] border border-[#2E2720] rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-[#E5C07B]">
                <RefreshCw className="w-5 h-5" />
                <h2 className="text-lg font-semibold">{labels.syncSection}</h2>
              </div>
              <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-950/30 border border-emerald-800/40 rounded-lg px-3 py-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{labels.syncStatusOk}</span>
              </div>
              <p className="text-xs text-[#A89F94] leading-relaxed">
                {labels.syncDesc}
              </p>
            </section>

            {/* 匯出資料 */}
            <section className="bg-[#1B1814] border border-[#2E2720] rounded-2xl p-5 space-y-3">
              <h2 className="text-lg font-semibold text-[#E5C07B]">
                {labels.exportSection}
              </h2>
              <p className="text-xs text-[#A89F94] leading-relaxed">
                {labels.exportDesc}
              </p>
              <button
                type="button"
                onClick={handleExportJson}
                className="flex items-center justify-center gap-2 bg-[#B85D19] hover:bg-[#CC6A21] text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-colors w-full sm:w-auto"
              >
                <Download className="w-4 h-4" />
                <span>{labels.exportBtn}</span>
              </button>
            </section>

            {/* 危險區域（附二次確認防呆） */}
            <section className="bg-[#231212] border border-[#5C2323] rounded-2xl p-5 space-y-5">
              <div className="flex items-center gap-2 text-red-400">
                <ShieldAlert className="w-5 h-5" />
                <h2 className="text-lg font-semibold">{labels.dangerZone}</h2>
              </div>

              {/* 清除紀錄 */}
              <div className="space-y-2 border-b border-[#3D1B1B] pb-4">
                <h3 className="text-sm font-medium text-red-200">
                  {labels.clearRecordsTitle}
                </h3>
                <p className="text-xs text-red-300/70">
                  {labels.clearRecordsDesc}
                </p>
                <button
                  type="button"
                  onClick={() => setConfirmClear(!confirmClear)}
                  className="flex items-center justify-center gap-2 bg-[#4A1C1C] hover:bg-[#632424] text-red-200 text-xs font-medium px-4 py-2.5 rounded-xl transition-colors w-full sm:w-auto"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>
                    {confirmClear ? labels.confirmText : labels.clearRecordsBtn}
                  </span>
                </button>
              </div>

              {/* 永久刪除帳號 */}
              <div className="space-y-2">
                <h3 className="text-sm font-medium text-red-200">
                  {labels.deleteAccountTitle}
                </h3>
                <p className="text-xs text-red-300/70 leading-relaxed">
                  {labels.deleteAccountDesc}
                </p>
                <button
                  type="button"
                  onClick={() => setConfirmDelete(!confirmDelete)}
                  className="flex items-center justify-center gap-2 bg-red-700 hover:bg-red-600 text-white text-xs font-medium px-4 py-2.5 rounded-xl transition-colors w-full sm:w-auto"
                >
                  <AlertTriangle className="w-4 h-4" />
                  <span>
                    {confirmDelete
                      ? labels.confirmText
                      : labels.deleteAccountBtn}
                  </span>
                </button>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
