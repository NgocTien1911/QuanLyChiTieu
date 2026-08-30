import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { Keyboard, X, Command, Sparkles } from 'lucide-react';

export const KeyboardHelpModal = () => {
  const { isKeyboardHelpOpen, closeKeyboardHelp } = useFinance();

  if (!isKeyboardHelpOpen) return null;

  const shortcutGroups = [
    {
      title: 'Thao Tác Nhập Liệu & Modal',
      shortcuts: [
        { keys: ['Esc'], desc: 'Đóng Modal / Cửa sổ đang mở' },
        { keys: ['Ctrl', 'I'], desc: 'Mở Modal Thu Nhập (+) & nhảy sang Tab Thu Nhập' },
        { keys: ['Ctrl', 'E'], desc: 'Mở Modal Chi Tiêu (-) & nhảy sang Tab Chi Tiêu' },
      ],
    },
    {
      title: 'Điều Hướng Nhanh Section (Phím Số)',
      shortcuts: [
        { keys: ['1'], desc: 'Chuyển sang Tab Tổng Quan (Dashboard)' },
        { keys: ['2'], desc: 'Chuyển sang Tab Quản Lý Thu Nhập' },
        { keys: ['3'], desc: 'Chuyển sang Tab Kiểm Soát Chi Tiêu' },
        { keys: ['4'], desc: 'Chuyển sang Tab Báo Cáo Dòng Tiền' },
        { keys: ['5'], desc: 'Chuyển sang Tab Giới Thiệu App' },
      ],
    },
    {
      title: 'Trợ Giúp & Khác',
      shortcuts: [
        { keys: ['?'], desc: 'Bật / Tắt Bảng Hướng Dẫn Phím Tắt này' },
      ],
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        onClick={closeKeyboardHelp}
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-fade-in"
      />

      {/* Modal Box */}
      <div className="relative z-10 w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-200 p-6 sm:p-7 space-y-6 animate-scale-up">
        
        {/* Modal Header */}
        <div className="flex items-start justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-100 border border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0 shadow-xs">
              <Keyboard className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-slate-800 leading-tight flex items-center gap-2">
                Bảng Phím Tắt Hỗ Trợ (Shortcuts)
                <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  Keyboard Support
                </span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Sử dụng bàn phím giúp bạn thao tác nhanh hơn gấp 3 lần
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeKeyboardHelp}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="space-y-5 max-h-[60vh] overflow-y-auto pr-1">
          {shortcutGroups.map((group, gIdx) => (
            <div key={gIdx} className="space-y-2.5">
              <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">
                {group.title}
              </h4>

              <div className="space-y-1.5">
                {group.shortcuts.map((sc, sIdx) => (
                  <div 
                    key={sIdx}
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200/70 hover:bg-slate-100/80 transition-colors"
                  >
                    <span className="text-xs font-semibold text-slate-700">
                      {sc.desc}
                    </span>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {sc.keys.map((k, kIdx) => (
                        <React.Fragment key={kIdx}>
                          {kIdx > 0 && <span className="text-xs text-slate-400 font-bold">+</span>}
                          <kbd className="px-2.5 py-1 text-xs font-mono font-bold text-slate-800 bg-white border border-slate-300 rounded-lg shadow-xs">
                            {k}
                          </kbd>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs text-slate-500 font-medium">
          <span className="flex items-center gap-1.5 text-slate-400">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Bấm bất kỳ đâu ngoài cửa sổ hoặc bấm Esc để đóng
          </span>

          <button
            type="button"
            onClick={closeKeyboardHelp}
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-all shadow-md shadow-emerald-600/20 cursor-pointer"
          >
            Đã Hiểu
          </button>
        </div>

      </div>
    </div>
  );
};
