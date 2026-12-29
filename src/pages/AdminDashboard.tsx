import React, { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  Mail,
  DollarSign,
  MessageSquare,
  Megaphone,
  Eye,
  EyeOff,
  Download,
  Plus,
  Edit3,
  Trash2,
  AlertCircle,
  CheckCircle2,
  Search,
} from 'lucide-react';

// 預留五國語言翻譯介面（未來可直接對接全站 i18n）
const labels = {
  adminTitle: '行政管理後台',
  tabs: {
    overview: '總覽儀表板',
    members: '會員管理',
    marketing: '行銷名單',
    finance: '財務損益',
    announcements: '公告管理',
    tickets: '客服工單',
  },
  stats: {
    totalMembers: '總註冊會員',
    verified: '已驗證會員',
    active30d: '活躍會員（近30天）',
    newMonth: '本月新增',
    deleted: '已刪除帳號',
    marketingOptIn: '同意行銷',
  },
  memberSearchPlaceholder: '搜尋會員 Email...',
  exportCsv: '匯出有效名單 CSV',
  createAnnouncement: '新增公告',
  financeAlert: '部分外部語音帳單尚未匯入，淨利率將於月底結算後更新。',
  actualPnl: '實際損益（Actual P&L）',
  budgetPnl: '預算損益（Budget P&L）',
  noTickets: '目前沒有待處理的客服訊息',
};

type TabKey = 'overview' | 'members' | 'marketing' | 'finance' | 'announcements' | 'tickets';

interface MemberItem {
  id: string;
  email: string;
  registered: string;
  loginType: 'email' | 'google';
  status: 'Active' | 'Deleted';
  plan: string;
  marketingOptIn: boolean;
}

const initialMembers: MemberItem[] = [
  {
    id: '1',
    email: 'dick.ivy.1226@gmail.com',
    registered: '2026-11-21',
    loginType: 'email',
    status: 'Active',
    plan: '免費方案',
    marketingOptIn: true,
  },
  {
    id: '2',
    email: 'ad0816916@gmail.com',
    registered: '2026-11-17',
    loginType: 'google',
    status: 'Active',
    plan: '免費方案',
    marketingOptIn: false,
  },
  {
    id: '3',
    email: 'longlight.rebirth@gmail.com',
    registered: '2026-11-15',
    loginType: 'google',
    status: 'Active',
    plan: '免費方案',
    marketingOptIn: true,
  },
  {
    id: '4',
    email: 'very.love.shake@gmail.com',
    registered: '2026-10-10',
    loginType: 'email',
    status: 'Active',
    plan: '測試年費方案',
    marketingOptIn: true,
  },
];

// Email 個資隱私遮罩函式
function maskEmail(email: string): string {
  const [name, domain] = email.split('@');
  if (!name || !domain) return email;
  const visible = name.slice(0, 3);
  return `${visible}***@${domain}`;
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [announcements, setAnnouncements] = useState([
    {
      id: 'a1',
      title: '系統正式上線服務公告',
      status: '草稿',
      updatedAt: '2026-12-30',
    },
  ]);

  const toggleRevealEmail = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredMembers = initialMembers.filter((m) =>
    m.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const marketingMembers = initialMembers.filter(
    (m) => m.status === 'Active' && m.marketingOptIn
  );

  const handleExportMarketingCsv = () => {
    const csvHeader = 'Email,Registered,Plan\n';
    const csvRows = marketingMembers
      .map((m) => `${m.email},${m.registered},${m.plan}`)
      .join('\n');
    const blob = new Blob([csvHeader + csvRows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `marketing-contacts-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleAddAnnouncement = () => {
    const newId = `a${Date.now()}`;
    setAnnouncements([
      {
        id: newId,
        title: '新系統維護與功能更新通知',
        status: '草稿',
        updatedAt: new Date().toISOString().slice(0, 10),
      },
      ...announcements,
    ]);
  };

  const navItems: { key: TabKey; label: string; icon: React.ReactNode }[] = [
    { key: 'overview', label: labels.tabs.overview, icon: <LayoutDashboard className="w-4 h-4" /> },
    { key: 'members', label: labels.tabs.members, icon: <Users className="w-4 h-4" /> },
    { key: 'marketing', label: labels.tabs.marketing, icon: <Mail className="w-4 h-4" /> },
    { key: 'finance', label: labels.tabs.finance, icon: <DollarSign className="w-4 h-4" /> },
    { key: 'announcements', label: labels.tabs.announcements, icon: <Megaphone className="w-4 h-4" /> },
    { key: 'tickets', label: labels.tabs.tickets, icon: <MessageSquare className="w-4 h-4" /> },
  ];
  return (
    <div className="min-h-screen bg-[#141210] text-[#F3EFEA] px-4 py-6 sm:px-6">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* 頁首標題 */}
        <header className="border-b border-[#2C2620] pb-4">
          <h1 className="text-2xl font-bold tracking-wide text-[#F5EFE6]">
            {labels.adminTitle}
          </h1>
        </header>

        {/* 手機版單排橫向滑動導覽列（不折行佔用高度） */}
        <nav className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          {navItems.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setActiveTab(item.key)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap shrink-0 transition-all ${
                activeTab === item.key
                  ? 'bg-[#B85D19] text-white shadow-md'
                  : 'bg-[#1B1814] text-[#A89F94] border border-[#2E2720] hover:text-[#F3EFEA]'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        {/* 1. 總覽儀表板 */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
            {[
              { label: labels.stats.totalMembers, value: '8' },
              { label: labels.stats.verified, value: '8' },
              { label: labels.stats.active30d, value: '1' },
              { label: labels.stats.newMonth, value: '0' },
              { label: labels.stats.deleted, value: '2' },
              { label: labels.stats.marketingOptIn, value: '2' },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="bg-[#1B1814] border border-[#2E2720] rounded-2xl p-4 space-y-1"
              >
                <div className="text-2xl font-bold text-[#E5C07B]">{stat.value}</div>
                <div className="text-xs text-[#A89F94]">{stat.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* 2. 會員管理（含個資遮罩與小眼睛展開） */}
        {activeTab === 'members' && (
          <div className="space-y-4">
            <div className="relative">
              <Search className="w-4 h-4 text-[#8C8277] absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={labels.memberSearchPlaceholder}
                className="w-full bg-[#1B1814] border border-[#2E2720] rounded-xl pl-10 pr-4 py-2.5 text-sm text-[#F3EFEA] focus:outline-none focus:border-[#D48C46]"
              />
            </div>

            {/* 手機版卡片式清單（避免多欄表格擠壓） */}
            <div className="space-y-3">
              {filteredMembers.map((member) => {
                const isRevealed = !!revealedIds[member.id];
                return (
                  <div
                    key={member.id}
                    className="bg-[#1B1814] border border-[#2E2720] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-[#F3EFEA]">
                          {isRevealed ? member.email : maskEmail(member.email)}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleRevealEmail(member.id)}
                          className="p-1 text-[#A89F94] hover:text-[#E5C07B] rounded-lg"
                          title="顯示或隱藏完整 Email"
                        >
                          {isRevealed ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                      <div className="text-xs text-[#8C8277] flex flex-wrap gap-3">
                        <span>註冊：{member.registered}</span>
                        <span>方式：{member.loginType}</span>
                        <span>方案：{member.plan}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-950/50 text-emerald-400 border border-emerald-800/40">
                        {member.status === 'Active' ? '正常' : '已刪除'}
                      </span>
                      <span className="text-xs px-2.5 py-1 rounded-full bg-[#26211B] text-[#E5C07B]">
                        {member.marketingOptIn ? '同意行銷' : '未同意'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 3. 行銷名單 */}
        {activeTab === 'marketing' && (
          <div className="bg-[#1B1814] border border-[#2E2720] rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[#A89F94]">
                僅列出已同意行銷、未撤回且帳號正常之有效會員名單。
              </p>
              <button
                type="button"
                onClick={handleExportMarketingCsv}
                className="flex items-center gap-2 bg-[#B85D19] hover:bg-[#CC6A21] text-white text-xs font-medium px-4 py-2.5 rounded-xl transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>{labels.exportCsv}</span>
              </button>
            </div>

            <div className="divide-y divide-[#2E2720]">
              {marketingMembers.map((m) => (
                <div key={m.id} className="py-3 flex items-center justify-between text-sm">
                  <span className="text-[#F3EFEA]">{maskEmail(m.email)}</span>
                  <span className="text-xs text-[#8C8277]">{m.registered}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. 財務損益 */}
        {activeTab === 'finance' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs text-amber-300 bg-amber-950/30 border border-amber-800/40 rounded-xl p-3.5">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{labels.financeAlert}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#1B1814] border border-[#2E2720] rounded-2xl p-5 space-y-3">
                <h2 className="text-base font-semibold text-[#E5C07B]">{labels.actualPnl}</h2>
                <div className="space-y-2 text-xs text-[#A89F94]">
                  <div className="flex justify-between">
                    <span>人工薪資（Labor）</span>
                    <span className="text-[#F3EFEA]">US$2,500.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>雲端與開發工具訂閱</span>
                    <span className="text-[#F3EFEA]">US$120.00</span>
                  </div>
                  <div className="flex justify-between border-t border-[#2E2720] pt-2 font-medium">
                    <span>目前累計總成本</span>
                    <span className="text-red-400">US$2,620.00</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#1B1814] border border-[#2E2720] rounded-2xl p-5 space-y-3">
                <h2 className="text-base font-semibold text-[#E5C07B]">{labels.budgetPnl}</h2>
                <div className="space-y-2 text-xs text-[#A89F94]">
                  <div className="flex justify-between">
                    <span>預估金流手續費</span>
                    <span className="text-[#F3EFEA]">US$50.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>預估營運淨利</span>
                    <span className="text-emerald-400">US$50.00</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 5. 公告管理（已整合進後台） */}
        {activeTab === 'announcements' && (
          <div className="space-y-4">
            <button
              type="button"
              onClick={handleAddAnnouncement}
              className="flex items-center gap-2 bg-[#B85D19] hover:bg-[#CC6A21] text-white text-sm font-medium px-4 py-2.5 rounded-xl transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>{labels.createAnnouncement}</span>
            </button>

            <div className="space-y-3">
              {announcements.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#1B1814] border border-[#2E2720] rounded-2xl p-4 flex items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="text-sm font-medium text-[#F3EFEA]">{item.title}</div>
                    <div className="text-xs text-[#8C8277]">
                      狀態：{item.status} ・ 更新日期：{item.updatedAt}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      className="p-2 bg-[#26211B] hover:bg-[#322B23] rounded-lg text-[#E5C07B]"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setAnnouncements(announcements.filter((a) => a.id !== item.id))
                      }                      className="p-2 bg-[#3A1C1C] hover:bg-[#4F2424] rounded-lg text-red-300"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. 客服工單 */}
        {activeTab === 'tickets' && (
          <div className="bg-[#1B1814] border border-[#2E2720] rounded-2xl p-8 text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
            <p className="text-sm text-[#A89F94]">{labels.noTickets}</p>
          </div>
        )}
      </div>
    </div>
  );
}

