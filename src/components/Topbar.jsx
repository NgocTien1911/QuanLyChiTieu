import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { Menu, Plus, Calendar, Database, RefreshCw } from 'lucide-react';
import { format } from 'date-fns';

export const Topbar = () => {
  const { 
    activeTab, 
    toggleMobileSidebar, 
    openAddModal, 
    openResetModal,
    weekRange,
    isMongoConnected
  } = useFinance();

  const getPageTitle = () => {
    switch (activeTab) {
      case 'income':
        return { title: 'Quản Lý Thu Nhập', desc: 'Thống kê danh sách các khoản thu nhập trong tuần' };
      case 'expense':
        return { title: 'Phân Tích Chi Tiêu', desc: 'Cơ cấu chi tiêu phân loại theo nhóm nhu cầu' };
      case 'reports':
        return { title: 'Báo Cáo & Biểu Đồ', desc: 'Trực quan hóa biểu đồ dòng tiền thu chi theo ngày' };
      case 'landing':
        return { title: 'Giới Thiệu FinFlow VN', desc: 'Ứng dụng quản lý tài chính cá nhân tối ưu cho người Việt' };
      case 'dashboard':
      default:
        return { title: 'Dashboard Tổng Quan', desc: 'Báo cáo tổng hợp thu nhập, chi tiêu và số dư tích lũy' };
    }
  };

  const pageInfo = getPageTitle();

  const startFormatted = weekRange?.start ? format(weekRange.start, 'dd/MM') : '';
  const endFormatted = weekRange?.end ? format(weekRange.end, 'dd/MM/yyyy') : '';

  return (
    <header className="sticky top-0 z-20 w-full bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-8 py-3.5 flex items-center justify-between shadow-xs">
      
      {/* Left: Mobile Toggle & Page Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={toggleMobileSidebar}
          className="lg:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/70 border border-slate-200 transition-colors"
          title="Mở Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div>
          <h1 className="text-lg sm:text-xl font-extrabold text-slate-800 tracking-tight leading-tight">
            {pageInfo.title}
          </h1>
          <p className="hidden md:block text-xs text-slate-500 mt-0.5">
            {pageInfo.desc}
          </p>
        </div>
      </div>

      {/* Right: Date Badge & Quick Add CTAs */}
      <div className="flex items-center gap-2 sm:gap-3">
        
        {/* DB Connection Status Badge */}
        <div 
          className={`hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-[11px] font-bold border transition-all ${
            isMongoConnected 
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
              : 'bg-amber-50 text-amber-700 border-amber-200'
          }`}
          title={isMongoConnected ? "Đã kết nối MongoDB Database" : "Offline Mode (LocalStorage)"}
        >
          <Database className={`w-3.5 h-3.5 ${isMongoConnected ? 'text-emerald-600' : 'text-amber-600'}`} />
          <span>{isMongoConnected ? 'MongoDB Online' : 'LocalStorage Mode'}</span>
        </div>

        {/* Current Week Range Badge */}
        {weekRange?.start && (
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-slate-100/90 text-slate-600 rounded-xl border border-slate-200/80 text-xs font-semibold">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span>Tuần: {startFormatted} - {endFormatted}</span>
          </div>
        )}

      </div>

    </header>
  );
};
