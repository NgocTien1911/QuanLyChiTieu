import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { AlertTriangle, RefreshCw, Trash2, X, Sparkles } from 'lucide-react';

export const ResetConfirmModal = () => {
  const { 
    isResetModalOpen, 
    closeResetModal, 
    resetToMockData, 
    clearAllTransactions,
    isResetting 
  } = useFinance();

  if (!isResetModalOpen) return null;

  const handleClearAll = async () => {
    await clearAllTransactions();
    closeResetModal();
  };

  const handleResetMock = async () => {
    await resetToMockData();
    closeResetModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop Overlay */}
      <div 
        onClick={closeResetModal}
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-fade-in"
      />

      {/* Modal Content Box */}
      <div className="relative z-10 w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 sm:p-7 space-y-6 animate-scale-up">
        
        {/* Modal Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 border border-rose-200 flex items-center justify-center text-rose-600 shrink-0 shadow-xs">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-slate-800 leading-tight">
                Tùy Chọn Reset Dữ Liệu
              </h3>
              <p className="text-xs text-slate-500 mt-0.5 font-medium">
                Vui lòng lựa chọn cách thức xử lý dữ liệu giao dịch của bạn
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeResetModal}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Options Description */}
        <div className="space-y-3">
          
          {/* Option A: Clear All (User wants to input manually from 0) */}
          <button
            type="button"
            onClick={handleClearAll}
            disabled={isResetting}
            className="w-full text-left p-4 rounded-2xl bg-rose-50/80 hover:bg-rose-100/80 border border-rose-200/90 transition-all cursor-pointer group active:scale-[0.99] space-y-1.5"
          >
            <div className="flex items-center justify-between">
              <span className="font-extrabold text-sm text-rose-900 flex items-center gap-2">
                <Trash2 className="w-4 h-4 text-rose-600 group-hover:scale-110 transition-transform" />
                Xóa Trắng Dữ Liệu (Về 0đ để tự nhập)
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider bg-rose-200/80 text-rose-800 px-2 py-0.5 rounded-md">
                Khuyên Dùng
              </span>
            </div>
            <p className="text-xs text-rose-700 font-normal leading-relaxed">
              Xóa sạch toàn bộ giao dịch hiện tại về <strong>0đ</strong>. Phù hợp nếu bạn muốn bắt đầu tự nhập dữ liệu thực tế của cá nhân.
            </p>
          </button>

          {/* Option B: Reset to 6 initial mock items */}
          <button
            type="button"
            onClick={handleResetMock}
            disabled={isResetting}
            className="w-full text-left p-4 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-all cursor-pointer group active:scale-[0.99] space-y-1.5"
          >
            <div className="flex items-center justify-between">
              <span className="font-bold text-sm text-slate-800 flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-slate-600 group-hover:rotate-180 transition-transform duration-500" />
                Khôi Phục 6 Giao Dịch Mẫu Ban Đầu
              </span>
              <span className="text-[10px] font-semibold text-slate-500 bg-slate-200/70 px-2 py-0.5 rounded-md">
                Sample Data
              </span>
            </div>
            <p className="text-xs text-slate-500 font-normal leading-relaxed">
              Xóa giao dịch tự thêm và khôi phục lại 6 giao dịch mẫu mặc định của hệ thống.
            </p>
          </button>

        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={closeResetModal}
            disabled={isResetting}
            className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 font-semibold text-xs transition-all cursor-pointer"
          >
            Hủy Bỏ
          </button>
        </div>

      </div>
    </div>
  );
};
