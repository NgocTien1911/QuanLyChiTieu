import React from 'react';
import { FinanceProvider, useFinance } from './context/FinanceContext';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { LandingPage } from './components/LandingPage';
import { TransactionModal } from './components/TransactionModal';
import { ResetConfirmModal } from './components/ResetConfirmModal';
import { KeyboardHelpModal } from './components/KeyboardHelpModal';
import { BudgetModal } from './components/BudgetModal';
import { Keyboard } from 'lucide-react';

// Section components
import { OverviewSection } from './components/sections/OverviewSection';
import { IncomeSection } from './components/sections/IncomeSection';
import { ExpenseSection } from './components/sections/ExpenseSection';
import { ReportsSection } from './components/sections/ReportsSection';

const MainContent = () => {
  const { activeTab, isSidebarCollapsed, toastMessage, openKeyboardHelp } = useFinance();

  const renderActiveSection = () => {
    switch (activeTab) {
      case 'income':
        return <IncomeSection />;
      case 'expense':
        return <ExpenseSection />;
      case 'reports':
        return <ReportsSection />;
      case 'landing':
        return <LandingPage />;
      case 'dashboard':
      default:
        return <OverviewSection />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex font-sans antialiased selection:bg-emerald-500 selection:text-white relative">
      
      {/* Toast Alert Banner */}
      {toastMessage && (
        <div className="fixed top-4 right-4 z-50 px-4 py-3 bg-slate-900 text-white font-bold text-xs rounded-xl shadow-2xl border border-slate-700 flex items-center gap-2 animate-bounce">
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Floating Keyboard Shortcuts Trigger Button */}
      <button
        type="button"
        onClick={openKeyboardHelp}
        title="Bấm '?' hoặc click vào đây để mở Bảng Phím Tắt"
        className="fixed bottom-5 right-5 z-40 px-3.5 py-2.5 bg-slate-900 hover:bg-emerald-600 text-white font-extrabold text-xs rounded-2xl shadow-2xl border border-slate-700 hover:border-emerald-400 flex items-center gap-2 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
      >
        <Keyboard className="w-4 h-4 text-emerald-400" />
        <span className="hidden sm:inline">Phím Tắt</span>
        <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-white/20 rounded">?</kbd>
      </button>

      {/* Left Sidebar */}
      <Sidebar />

      {/* Main Container - Offsets dynamically on desktop based on sidebar width */}
      <div 
        className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${
          isSidebarCollapsed ? 'lg:ml-20' : 'lg:ml-64'
        }`}
      >
        {/* Topbar Navigation & Actions */}
        <Topbar />

        {/* Workspace Main Area */}
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {renderActiveSection()}
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-200/80 bg-white py-5 text-center text-xs text-slate-500 mt-8">
          <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 font-medium">
              <span className="text-slate-700 font-semibold">FinFlow VN &copy; {new Date().getFullYear()}</span>
              <span>•</span>
              <span className="text-slate-500">Ứng Dụng Quản Lý Tài Chính Cá Nhân VNĐ</span>
            </div>

            <div className="flex items-center gap-1 text-slate-500 font-medium">
              <span>Hỗ trợ Keyboard Support • Giao diện Luxury Glassmorphic</span>
            </div>
          </div>
        </footer>
      </div>

      {/* Transaction Modal */}
      <TransactionModal />

      {/* Reset Confirmation Modal */}
      <ResetConfirmModal />

      {/* Keyboard Shortcuts Help Modal */}
      <KeyboardHelpModal />

      {/* Budget Configuration Modal */}
      <BudgetModal />

    </div>
  );
};

export default function App() {
  return (
    <FinanceProvider>
      <MainContent />
    </FinanceProvider>
  );
}
