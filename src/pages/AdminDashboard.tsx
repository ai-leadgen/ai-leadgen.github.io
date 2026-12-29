import React, { useState } from 'react';
import {
  DollarSign,
  LayoutDashboard,
  Users,
  Mail,
  Megaphone,
  MessageSquare,
} from 'lucide-react';

type TabKey = 'finance' | 'overview' | 'members' | 'marketing' | 'announcements' | 'tickets';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<TabKey>('finance');

  const navItems: { key: TabKey; label: string; icon: React.ReactNode }[] = [
    { key: 'finance', label: '財務損益', icon: <DollarSign className="w-4 h-4" /> },
    { key: 'overview', label: '總覽', icon: <LayoutDashboard className="w-4 h-4" /> },
    { key: 'members', label: '會員管理', icon: <Users className="w-4 h-4" /> },
    { key: 'marketing', label: '行銷名單', icon: <Mail className="w-4 h-4" /> },
    { key: 'announcements', label: '公告管理', icon: <Megaphone className="w-4 h-4" /> },
    { key: 'tickets', label: '客服工單', icon: <MessageSquare className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#141210] text-[#F3EFEA] px-4 py-6 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <header className="border-b border-[#2C2620] pb-4">
          <h1 className="text-2xl font-bold text-[#F5EFE6]">行政管理後台</h1>
        </header>

        {/* 手機橫向滑動分頁列 */}
        <nav className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setActiveTab(item.key)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap shrink-0 ${
                activeTab === item.key
                  ? 'bg-[#B85D19] text-white'
                  : 'bg-[#1B1814] text-[#A89F94] border border-[#2E2720]'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* 1. 財務損益結構（純淨零數據骨架） */}
        {activeTab === 'finance' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: '總營收', value: '$0.00' },
                { label: '總成本支出', value: '$0.00' },
                { label: '淨利潤', value: '$0.00' },
                { label: '淨利率', value: '0%' },
              ].map((kpi, idx) => (
                <div
                  key={idx}
                  className="bg-[#1B1814] border border-[#2E2720] rounded-2xl p-4 space-y-1"
                >
                  <div className="text-xl font-bold text-[#E5C07B]">{kpi.value}</div>
                  <div className="text-xs text-[#A89F94]">{kpi.label}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#1B1814] border border-[#2E2720] rounded-2xl p-5 space-y-3">
                <h2 className="text-base font-semibold text-[#E5C07B]">實際損益（Actual P&L）</h2>
                <div className="space-y-2 text-xs text-[#A89F94]">
                  <div className="flex justify-between">
                    <span>訂閱與訂單收入</span>
                    <span className="text-[#F3EFEA]">$0.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>退款金額</span>
                    <span className="text-[#F3EFEA]">$0.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>金流手續費</span>
                    <span className="text-[#F3EFEA]">$0.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>營運與工具成本</span>
                    <span className="text-[#F3EFEA]">$0.00</span>
                  </div>
                  <div className="flex justify-between border-t border-[#2E2720] pt-2 font-medium text-[#F3EFEA]">
                    <span>實際淨損益</span>
                    <span>$0.00</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#1B1814] border border-[#2E2720] rounded-2xl p-5 space-y-3">
                <h2 className="text-base font-semibold text-[#E5C07B]">預算損益（Budget P&L）</h2>
                <div className="space-y-2 text-xs text-[#A89F94]">
                  <div className="flex justify-between">
                    <span>預估營收</span>
                    <span className="text-[#F3EFEA]">$0.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>預估固定成本</span>
                    <span className="text-[#F3EFEA]">$0.00</span>
                  </div>
                  <div className="flex justify-between border-t border-[#2E2720] pt-2 font-medium text-[#F3EFEA]">
                    <span>預估淨損益</span>
                    <span>$0.00</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. 總覽 */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {['總註冊會員', '已驗證會員', '活躍會員', '本月新增', '已刪除帳號', '同意行銷'].map(
              (title, idx) => (
                <div
                  key={idx}
                  className="bg-[#1B1814] border border-[#2E2720] rounded-2xl p-4 space-y-1"
                >
                  <div className="text-2xl font-bold text-[#E5C07B]">0</div>
                  <div className="text-xs text-[#A89F94]">{title}</div>
                </div>
              )
            )}
          </div>
        )}

        {/* 3. 其餘空狀態分頁 */}
        {(activeTab === 'members' ||
          activeTab === 'marketing' ||
          activeTab === 'announcements' ||
          activeTab === 'tickets') && (
          <div className="bg-[#1B1814] border border-[#2E2720] rounded-2xl p-8 text-center">
            <p className="text-sm text-[#8C8277]">目前尚無資料紀錄</p>
          </div>
        )}
      </div>
    </div>
  );
}
