import React from 'react';
import { WeekNavigator } from '../Dashboard/WeekNavigator';
import { SummaryCards } from '../Dashboard/SummaryCards';
import { IncomeList } from '../Dashboard/IncomeList';
import { ExpenseCategoryBreakdown } from '../Dashboard/ExpenseCategoryBreakdown';
import { CashFlowChart } from '../Dashboard/CashFlowChart';
import { TransactionHistoryTable } from '../Dashboard/TransactionHistoryTable';
import { useFinance } from '../../context/FinanceContext';
import { Plus, LayoutDashboard, ShieldCheck, ArrowUpRight } from 'lucide-react';

export const OverviewSection = () => {
  const { openAddModal, setActiveTab } = useFinance();

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      
      {/* Overview Hero Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-950 p-6 sm:p-8 rounded-3xl text-white shadow-xl">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>FinFlow VN Executive Dashboard</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight text-white">
              Tổng Quan Dòng Tiền & Tài Chính
            </h2>
            <p className="text-sm text-slate-300 font-normal">
              Theo dõi bức tranh tài chính toàn diện hàng tuần, phân tích biến động thu nhập, chi tiêu và số dư tiết kiệm khả dụng.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => {
                setActiveTab('income');
                openAddModal('INCOME');
              }}
              className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-bold text-xs rounded-xl shadow-lg shadow-emerald-500/25 flex items-center gap-2 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Thu Nhập</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('expense');
                openAddModal('EXPENSE');
              }}
              className="px-4 py-2.5 bg-white/10 hover:bg-white/20 active:scale-95 text-white border border-white/20 font-bold text-xs rounded-xl backdrop-blur-md flex items-center gap-2 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Chi Tiêu</span>
            </button>
          </div>
        </div>
      </div>

      {/* Week Navigation bar */}
      <WeekNavigator />

      {/* Primary KPI Cards */}
      <SummaryCards />

      {/* Visual Analytics Grid: Income vs Expense Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <IncomeList />
        <ExpenseCategoryBreakdown />
      </div>

      {/* Cash Flow Visual Chart */}
      <CashFlowChart />

      {/* Transaction History Table */}
      <TransactionHistoryTable />

    </div>
  );
};
