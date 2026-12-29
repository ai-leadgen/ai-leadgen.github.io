import React, { useState } from 'react';
import { Shield, UserCircle } from 'lucide-react';
import MemberCenter from './pages/MemberCenter';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  // 預設頁面切換：'member'（會員中心） | 'admin'（行政後台）
  const [currentView, setCurrentView] = useState<'member' | 'admin'>('member');

  return (
    <div className="min-h-screen bg-[#141210] text-[#F3EFEA]">
      {/* 頂部系統導覽列（獨立運作，不與樹洞系統混雜） */}
      <header className="sticky top-0 z-50 bg-[#1B1814]/95 backdrop-blur border-b border-[#2E2720] px-4 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#D48C46]" />
            <span className="font-bold tracking-wider text-sm sm:text-base text-[#F5EFE6]">
              AI-LEADGEN 會員與管理系統
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCurrentView('member')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                currentView === 'member'
                  ? 'bg-[#B85D19] text-white'
                  : 'bg-[#26211B] text-[#A89F94] hover:text-[#F3EFEA]'
              }`}
            >
              <UserCircle className="w-4 h-4" />
              <span>會員中心</span>
            </button>

            <button
              type="button"
              onClick={() => setCurrentView('admin')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                currentView === 'admin'
                  ? 'bg-[#B85D19] text-white'
                  : 'bg-[#26211B] text-[#A89F94] hover:text-[#F3EFEA]'
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>行政後台</span>
            </button>
          </div>
        </div>
      </header>

      {/* 主畫面渲染區 */}
      <main>
        {currentView === 'member' ? <MemberCenter /> : <AdminDashboard />}
      </main>
    </div>
  );
}
