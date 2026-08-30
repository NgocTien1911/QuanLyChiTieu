import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { 
  Wallet, 
  LayoutDashboard, 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  Sparkles, 
  PlusCircle, 
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  X
} from 'lucide-react';

export const Sidebar = () => {
  const { 
    activeTab, 
    setActiveTab, 
    openAddModal, 
    openResetModal,
    isSidebarCollapsed,
    toggleSidebar,
    isMobileSidebarOpen,
    closeMobileSidebar
  } = useFinance();

  const navItems = [
    { id: 'dashboard', label: 'Tổng quan', icon: LayoutDashboard },
    { id: 'income', label: 'Thu nhập', icon: TrendingUp },
    { id: 'expense', label: 'Chi tiêu', icon: TrendingDown },
    { id: 'reports', label: 'Báo cáo Dòng tiền', icon: BarChart3 },
    { id: 'landing', label: 'Giới thiệu app', icon: Sparkles },
  ];

  const handleNavClick = (id) => {
    setActiveTab(id);
    closeMobileSidebar();
  };

  const sidebarContent = (
    <div className="h-full flex flex-col justify-between py-5 px-3 bg-white border-r border-slate-200 shadow-sm overflow-y-auto transition-all duration-300">
      
      {/* Top Header & Logo */}
      <div className="space-y-6">
        <div className={`flex items-center gap-3 px-2 ${isSidebarCollapsed ? 'justify-center' : 'justify-between'}`}>
          <div 
            onClick={() => handleNavClick('dashboard')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform duration-200 shrink-0">
              <Wallet className="w-5 h-5 text-white font-bold" />
            </div>
            {!isSidebarCollapsed && (
              <div className="flex flex-col">
                <span className="text-lg font-extrabold tracking-tight text-slate-800 leading-tight">
                  FinFlow <span className="text-emerald-600">VN</span>
                </span>
                <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200/60 w-max mt-0.5">
                  Quản lý VNĐ
                </span>
              </div>
            )}
          </div>

          {/* Close button for Mobile */}
          <button 
            onClick={closeMobileSidebar}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>



        {/* Main Nav Items */}
        <nav className="space-y-1.5">
          <div className={`text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-2 ${isSidebarCollapsed ? 'hidden' : 'block'}`}>
            Menu Chính
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                title={item.label}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200/80 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                } ${isSidebarCollapsed ? 'justify-center' : ''}`}
              >
                <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-emerald-600' : 'text-slate-400'}`} />
                {!isSidebarCollapsed && (
                  <span className="truncate">{item.label}</span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Actions & Footer */}
      <div className="space-y-2 pt-4 border-t border-slate-100 px-1 mt-6">
        {/* Reset Mock Data button */}
        <button
          type="button"
          onClick={openResetModal}
          title="Khôi phục hoặc Xóa sạch dữ liệu"
          className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold text-rose-700 bg-rose-50/80 hover:bg-rose-100 border border-rose-200/80 active:scale-95 transition-all cursor-pointer shadow-xs ${
            isSidebarCollapsed ? 'justify-center' : ''
          }`}
        >
          <RefreshCw className="w-4 h-4 shrink-0 text-rose-500" />
          {!isSidebarCollapsed && <span>Reset / Xóa Dữ Liệu</span>}
        </button>

        {/* Collapse Sidebar Toggle Button (Desktop Only) */}
        <button
          type="button"
          onClick={toggleSidebar}
          title={isSidebarCollapsed ? "Mở rộng Sidebar" : "Thu gọn Sidebar"}
          className={`hidden lg:flex w-full items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer ${
            isSidebarCollapsed ? 'justify-center' : 'justify-between'
          }`}
        >
          {!isSidebarCollapsed && <span>Thu gọn Menu</span>}
          {isSidebarCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (Fixed) */}
      <aside 
        className={`hidden lg:block fixed top-0 left-0 bottom-0 z-30 transition-all duration-300 ${
          isSidebarCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {isMobileSidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div 
            onClick={closeMobileSidebar}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity animate-fade-in"
          />

          {/* Drawer Content */}
          <div className="relative z-10 w-72 h-full">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};
