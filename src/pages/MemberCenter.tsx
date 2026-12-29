import React, { useState } from 'react';
import { User, Database, Download, Trash2, ShieldAlert, Save } from 'lucide-react';

export default function MemberCenter() {
  const [activeTab, setActiveTab] = useState<'account' | 'data'>('account');
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  return (
    <div className="min-h-screen bg-[#141210] text-[#F3EFEA] px-4 py-6 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-6">
        <header className="border-b border-[#2C2620] pb-4">
          <h1 className="text-2xl font-bold text-[#F5EFE6]">會員中心</h1>
        </header>

        <nav className="grid grid-cols-2 gap-2 p-1 bg-[#1D1915] rounded-xl border border-[#2E2720]">
          <button
            type="button"
            onClick={() => setActiveTab('account')}
            className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium ${
              activeTab === 'account' ? 'bg-[#B85D19] text-white' : 'text-[#A89F94]'
            }`}
          >
            <User className="w-4 h-4" />
            <span>基本資料與方案</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('data')}
            className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium ${
              activeTab === 'data' ? 'bg-[#B85D19] text-white' : 'text-[#A89F94]'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>資料與隱私</span>
          </button>
        </nav>

        {activeTab === 'account' && (
          <div className="space-y-6">
            <section className="bg-[#1B1814] border border-[#2E2720] rounded-2xl p-5 space-y-4">
              <h2 className="text-lg font-semibold text-[#E5C07B]">基本資料</h2>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-[#A89F94] mb-1">顯示名稱</label>
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="尚未設定"
                    className="w-full bg-[#12100E] border border-[#332C24] rounded-xl px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A89F94] mb-1">電子郵件</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="尚未綁定"
                    className="w-full bg-[#12100E] border border-[#332C24] rounded-xl px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#A89F94] mb-1">聯絡電話</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="選填"
                    className="w-full bg-[#12100E] border border-[#332C24] rounded-xl px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
              <button
                type="button"
                className="flex items-center justify-center gap-2 bg-[#B85D19] text-white text-sm font-medium px-6 py-2.5 rounded-xl w-full sm:w-auto"
              >
                <Save className="w-4 h-4" />
                <span>儲存變更</span>
              </button>
            </section>

            <section className="bg-[#1B1814] border border-[#2E2720] rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-[#E5C07B]">訂閱方案與額度</h2>
                <span className="text-xs px-2.5 py-1 rounded-full bg-[#2B2219] text-[#E5C07B]">
                  未訂閱
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="bg-[#12100E] border border-[#2A241E] rounded-xl p-3">
                  <div className="text-xs text-[#A89F94]">今日剩餘額度</div>
                  <div className="text-lg font-bold mt-1">0 / 0</div>
                </div>
                <div className="bg-[#12100E] border border-[#2A241E] rounded-xl p-3">
                  <div className="text-xs text-[#A89F94]">本月剩餘額度</div>
                  <div className="text-lg font-bold mt-1">0 / 0</div>
                </div>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'data' && (
          <div className="space-y-6">
            <section className="bg-[#1B1814] border border-[#2E2720] rounded-2xl p-5 space-y-3">
              <h2 className="text-lg font-semibold text-[#E5C07B]">資料匯出</h2>
              <button
                type="button"
                className="flex items-center justify-center gap-2 bg-[#26211B] border border-[#3D342A] text-sm px-4 py-2.5 rounded-xl"
              >
                <Download className="w-4 h-4" />
                <span>下載 JSON 備份</span>
              </button>
            </section>

            <section className="bg-[#231212] border border-[#5C2323] rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-red-400">
                <ShieldAlert className="w-5 h-5" />
                <h2 className="text-lg font-semibold">危險區域</h2>
              </div>
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  className="flex items-center gap-2 bg-[#4A1C1C] text-red-200 text-xs px-4 py-2.5 rounded-xl"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>清除資料</span>
                </button>
                <button
                  type="button"
                  className="flex items-center gap-2 bg-red-700 text-white text-xs px-4 py-2.5 rounded-xl"
                >
                  <span>永久刪除帳號</span>
                </button>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
