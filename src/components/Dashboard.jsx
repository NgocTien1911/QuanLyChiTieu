import React from 'react';
import { WeekNavigator } from './Dashboard/WeekNavigator';
import { SummaryCards } from './Dashboard/SummaryCards';
import { IncomeList } from './Dashboard/IncomeList';
import { ExpenseCategoryBreakdown } from './Dashboard/ExpenseCategoryBreakdown';
import { CashFlowChart } from './Dashboard/CashFlowChart';
import { TransactionHistoryTable } from './Dashboard/TransactionHistoryTable';
import { useFinance } from '../context/FinanceContext';
import { Plus, ArrowUpRight } from 'lucide-react';

export const Dashboard = () => {
  const { openAddModal, activeTab } = useFinance();

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      
      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800 tracking-tight">
            Thống Kê Tài Chính Cá Nhân
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Theo dõi bức tranh dòng tiền thu nhập, chi tiêu & số dư tích lũy hàng tuần
          </p>
        </div>

        {/* Quick Add CTA */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => openAddModal('INCOME')}
            className="px-4 py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-xs active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Thêm Thu Nhập</span>
          </button>

          <button
            onClick={() => openAddModal('EXPENSE')}
            className="px-4 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all shadow-xs active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Thêm Chi Tiêu</span>
          </button>
        </div>
      </div>

      {/* Week Navigator */}
      <WeekNavigator />

      {/* Summary KPI Cards */}
      <SummaryCards />

      {/* Render based on activeTab filter */}
      {activeTab === 'income' ? (
        <div className="space-y-6">
          <IncomeList />
          <TransactionHistoryTable />
        </div>
      ) : activeTab === 'expense' ? (
        <div className="space-y-6">
          <ExpenseCategoryBreakdown />
          <TransactionHistoryTable />
        </div>
      ) : activeTab === 'reports' ? (
        <div className="space-y-6">
          <CashFlowChart />
          <ExpenseCategoryBreakdown />
        </div>
      ) : (
        /* Full Dashboard View ('dashboard') */
        <>
          {/* Grid: Income List + Expense Category Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <IncomeList />
            <ExpenseCategoryBreakdown />
          </div>

          {/* Cash Flow Visual Chart */}
          <CashFlowChart />

          {/* History Table */}
          <TransactionHistoryTable />
        </>
      )}

    </div>
  );
};
