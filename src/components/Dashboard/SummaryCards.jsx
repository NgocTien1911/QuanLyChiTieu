import React from 'react';
import { useFinance } from '../../context/FinanceContext';
import { formatVND } from '../../utils/formatters';
import { TrendingUp, TrendingDown, PiggyBank, Plus, Minus } from 'lucide-react';

export const SummaryCards = () => {
  const { totalWeekIncome, totalWeekExpense, netWeekSavings, incomeTransactions, expenseTransactions, openAddModal } = useFinance();

  const isPositiveSavings = netWeekSavings >= 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      
      {/* Card 1: Total Weekly Income */}
      <div className="glass-card rounded-2xl p-6 border border-emerald-200/90 relative overflow-hidden group shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 flex items-center gap-1.5 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200/60">
            <TrendingUp className="w-4 h-4 text-emerald-600" />
            Tổng Thu Nhập Tuần
          </span>
          <button
            onClick={() => openAddModal('INCOME')}
            className="p-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 rounded-xl border border-emerald-200 transition-colors shadow-xs"
            title="Thêm khoản thu"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <div className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight mb-2">
          {formatVND(totalWeekIncome)}
        </div>

        <div className="flex items-center justify-between text-xs text-slate-500 pt-3 border-t border-slate-100">
          <span>{incomeTransactions.length} khoản thu phát sinh</span>
          <span className="text-emerald-600 font-bold">Thời gian thực</span>
        </div>
      </div>

      {/* Card 2: Total Weekly Expense */}
      <div className="glass-card rounded-2xl p-6 border border-rose-200/90 relative overflow-hidden group shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-rose-700 flex items-center gap-1.5 bg-rose-50 px-2.5 py-1 rounded-lg border border-rose-200/60">
            <TrendingDown className="w-4 h-4 text-rose-600" />
            Tổng Chi Tiêu Tuần
          </span>
          <button
            onClick={() => openAddModal('EXPENSE')}
            className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-xl border border-rose-200 transition-colors shadow-xs"
            title="Thêm khoản chi"
          >
            <Minus className="w-4 h-4" />
          </button>
        </div>

        <div className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight mb-2">
          {formatVND(totalWeekExpense)}
        </div>

        <div className="flex items-center justify-between text-xs text-slate-500 pt-3 border-t border-slate-100">
          <span>{expenseTransactions.length} giao dịch chi</span>
          <span className="text-rose-600 font-bold">Theo 4 danh mục</span>
        </div>
      </div>

      {/* Card 3: Net Savings / Balance */}
      <div className={`glass-card rounded-2xl p-6 border relative overflow-hidden group shadow-xs ${
        isPositiveSavings ? 'border-blue-200/90' : 'border-amber-200/90'
      }`}>
        <div className="flex items-center justify-between mb-4">
          <span className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 px-2.5 py-1 rounded-lg border ${
            isPositiveSavings 
              ? 'text-blue-700 bg-blue-50 border-blue-200/60' 
              : 'text-amber-700 bg-amber-50 border-amber-200/60'
          }`}>
            <PiggyBank className="w-4 h-4" />
            Số Dư Dòng Tiền Tuần
          </span>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
            isPositiveSavings
              ? 'bg-blue-100 text-blue-800 border-blue-300'
              : 'bg-amber-100 text-amber-800 border-amber-300'
          }`}>
            {isPositiveSavings ? 'Thặng dư (+)' : 'Bội chi (-)'}
          </span>
        </div>

        <div className={`text-2xl sm:text-3xl font-extrabold tracking-tight mb-2 ${
          isPositiveSavings ? 'text-blue-700' : 'text-amber-700'
        }`}>
          {formatVND(netWeekSavings)}
        </div>

        <div className="flex items-center justify-between text-xs text-slate-500 pt-3 border-t border-slate-100">
          <span>Dòng tiền = Thu - Chi</span>
          <span className={`font-bold ${isPositiveSavings ? 'text-blue-600' : 'text-amber-600'}`}>
            {isPositiveSavings ? 'Tài chính tích cực' : 'Cần chú ý chi tiêu'}
          </span>
        </div>
      </div>

    </div>
  );
};
