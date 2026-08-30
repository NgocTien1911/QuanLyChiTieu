import React from 'react';
import { useFinance } from '../../context/FinanceContext';
import { formatVND, formatDateTime } from '../../utils/formatters';
import { ArrowDownRight, Wallet, Laptop, Award, TrendingUp, PlusCircle, Trash2 } from 'lucide-react';

const ICON_MAP = {
  Wallet: Wallet,
  Laptop: Laptop,
  Award: Award,
  TrendingUp: TrendingUp,
  PlusCircle: PlusCircle,
};

export const IncomeList = () => {
  const { incomeTransactions, totalWeekIncome, deleteTransaction, openAddModal } = useFinance();

  return (
    <div className="glass-card rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-xs flex flex-col h-full">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200">
            <ArrowDownRight className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-base">Danh Sách Khoản Thu</h3>
            <p className="text-xs text-slate-500">
              Tổng: <span className="font-extrabold text-emerald-600">{formatVND(totalWeekIncome)}</span>
            </p>
          </div>
        </div>

        <button
          onClick={() => openAddModal('INCOME')}
          className="text-xs font-semibold px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 rounded-xl transition-colors shadow-xs"
        >
          + Thêm Khoản Thu
        </button>
      </div>

      {/* Income Items */}
      {incomeTransactions.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 text-center flex-1">
          <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-3">
            <Wallet className="w-6 h-6" />
          </div>
          <p className="text-sm font-medium text-slate-600">Chưa có khoản thu nhập nào trong tuần này</p>
          <p className="text-xs text-slate-400 mt-1">Bấm "+ Thêm Khoản Thu" để ghi nhận thu nhập mới</p>
        </div>
      ) : (
        <div className="space-y-2.5 overflow-y-auto max-h-[380px] pr-1">
          {incomeTransactions.map((tx) => (
            <div
              key={tx.id}
              className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50/80 hover:bg-slate-100/80 border border-slate-200/70 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-100/70 text-emerald-600 flex items-center justify-center border border-emerald-200">
                  <Wallet className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-800 flex items-center gap-2">
                    {tx.note || tx.categoryName}
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200">
                      {tx.categoryName}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {formatDateTime(tx.date)}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-sm font-extrabold text-emerald-600">
                  +{formatVND(tx.amount)}
                </span>
                <button
                  onClick={() => deleteTransaction(tx.id)}
                  className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-rose-600 transition-opacity"
                  title="Xóa khoản thu"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};
