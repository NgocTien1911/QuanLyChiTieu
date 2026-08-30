import React, { useState, useEffect } from 'react';
import { useFinance } from '../context/FinanceContext';
import { CATEGORIES } from '../data/mockData';
import { formatVND } from '../utils/formatters';
import { X, Sliders, RotateCcw, Check, AlertCircle } from 'lucide-react';

export const BudgetModal = () => {
  const { 
    isBudgetModalOpen, 
    closeBudgetModal, 
    categoryBudgets, 
    updateCategoryBudgets, 
    resetCategoryBudgets 
  } = useFinance();

  const [formData, setFormData] = useState({
    an_uong: 3000000,
    di_chuyen: 1500000,
    hoa_don: 4000000,
    khac_chi: 2000000,
  });

  useEffect(() => {
    if (categoryBudgets) {
      setFormData(categoryBudgets);
    }
  }, [categoryBudgets, isBudgetModalOpen]);

  if (!isBudgetModalOpen) return null;

  const handleChange = (catId, val) => {
    const numVal = Math.max(0, parseInt(val, 10) || 0);
    setFormData(prev => ({ ...prev, [catId]: numVal }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateCategoryBudgets(formData);
    closeBudgetModal();
  };

  const handleResetDefault = () => {
    resetCategoryBudgets();
    closeBudgetModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div 
        className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden space-y-0"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-slate-900 via-rose-950 to-slate-900 p-6 text-white relative">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-rose-500/20 border border-rose-400/30 flex items-center justify-center text-rose-300">
                <Sliders className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-white">Cấu Hình Ngân Sách Tuần</h3>
                <p className="text-xs text-rose-200/80">Đặt hạn mức chi tiêu tối đa cho từng danh mục</p>
              </div>
            </div>

            <button
              onClick={closeBudgetModal}
              className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSave} className="p-6 space-y-5">
          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-800 font-medium leading-relaxed">
              Hệ thống sẽ dựa vào các hạn mức này để hiển thị tiến trình và kích hoạt cảnh báo bội chi (gần chạm 75% hoặc vượt 100%).
            </p>
          </div>

          <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
            {CATEGORIES.EXPENSE.map((cat) => {
              const currentVal = formData[cat.id] ?? 0;

              return (
                <div key={cat.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 font-bold text-xs text-slate-800">
                      <span className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
                      {cat.name}
                    </span>
                    <span className="text-xs font-extrabold text-rose-600">
                      {formatVND(currentVal)}
                    </span>
                  </div>

                  <div className="relative">
                    <input
                      type="number"
                      min="0"
                      step="50000"
                      value={currentVal}
                      onChange={(e) => handleChange(cat.id, e.target.value)}
                      className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:border-rose-500 transition-all pr-16"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">
                      VNĐ
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Modal Footer Actions */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleResetDefault}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs rounded-xl flex items-center gap-2 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Khôi Phục Mặc Định</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={closeBudgetModal}
                className="px-4 py-2.5 bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold text-xs rounded-xl transition-colors cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 active:scale-95 text-white font-bold text-xs rounded-xl shadow-lg shadow-rose-600/25 flex items-center gap-2 transition-all cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>Lưu Ngân Sách</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
