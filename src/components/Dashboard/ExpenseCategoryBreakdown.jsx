import React from 'react';
import { useFinance } from '../../context/FinanceContext';
import { formatVND } from '../../utils/formatters';
import { Utensils, Car, FileText, ShoppingBag, PieChart } from 'lucide-react';

const CATEGORY_ICON_MAP = {
  an_uong: Utensils,
  di_chuyen: Car,
  hoa_don: FileText,
  khac_chi: ShoppingBag,
};

export const ExpenseCategoryBreakdown = () => {
  const { categoryExpenses, totalWeekExpense, openBudgetModal } = useFinance();

  return (
    <div className="glass-card rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-xs flex flex-col h-full">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-rose-50 text-rose-600 border border-rose-200">
            <PieChart className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-base">Cơ Cấu Chi Tiêu & Định Mức</h3>
            <p className="text-xs text-slate-500">
              Tổng chi: <span className="font-extrabold text-rose-600">{formatVND(totalWeekExpense)}</span>
            </p>
          </div>
        </div>

        <button
          onClick={openBudgetModal}
          className="text-xs font-bold text-rose-600 hover:text-rose-700 bg-rose-50 px-2.5 py-1 rounded-lg border border-rose-200 transition-colors cursor-pointer"
        >
          Cấu hình
        </button>
      </div>

      {/* Category Progress Cards */}
      <div className="space-y-3 flex-1 flex flex-col justify-center">
        {categoryExpenses.map((cat) => {
          const IconComp = CATEGORY_ICON_MAP[cat.id] || ShoppingBag;
          const isExceeded = cat.alertLevel === 'EXCEEDED';
          const isWarning = cat.alertLevel === 'WARNING';
          const budgetLimit = cat.budget || 1;

          return (
            <div 
              key={cat.id} 
              className={`p-3.5 rounded-xl border transition-all ${
                isExceeded 
                  ? 'bg-rose-50/70 border-rose-300' 
                  : isWarning 
                  ? 'bg-amber-50/50 border-amber-200' 
                  : 'bg-slate-50/80 border-slate-200/70'
              }`}
            >
              
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2.5">
                  <div 
                    className="w-8 h-8 rounded-xl flex items-center justify-center font-bold"
                    style={{ backgroundColor: `${cat.color}15`, border: `1px solid ${cat.color}35`, color: cat.color }}
                  >
                    <IconComp className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-bold text-slate-800 block leading-none">{cat.name}</span>
                      {isExceeded && (
                        <span className="text-[10px] font-black text-rose-600 bg-rose-100 px-1.5 py-0.5 rounded">Vượt hạn mức</span>
                      )}
                      {isWarning && (
                        <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded">Gần hạn mức</span>
                      )}
                    </div>
                    <span className="text-[11px] font-medium text-slate-500">{cat.count} giao dịch • Chiếm {cat.percentage}% tổng chi</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-sm font-extrabold text-slate-800 block leading-none">
                    {formatVND(cat.total)}
                  </span>
                  <span className={`text-[10px] ${isExceeded ? 'text-rose-600 font-extrabold' : 'text-slate-400'}`}>
                    Hạn mức: {formatVND(budgetLimit)}
                  </span>
                </div>
              </div>

              {/* Budget Progress Bar */}
              <div className="w-full bg-slate-200/70 rounded-full h-2 overflow-hidden p-0.5">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    isExceeded ? 'bg-rose-600' : isWarning ? 'bg-amber-500' : 'bg-emerald-500'
                  }`}
                  style={{
                    width: `${Math.min(cat.budgetPercent || 0, 100)}%`,
                  }}
                />
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
