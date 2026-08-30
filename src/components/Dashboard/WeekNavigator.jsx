import React from 'react';
import { useFinance } from '../../context/FinanceContext';
import { formatWeekRangeLabel } from '../../utils/formatters';
import { ChevronLeft, ChevronRight, Calendar, RotateCcw } from 'lucide-react';
import { format } from 'date-fns';

export const WeekNavigator = () => {
  const { weekRange, selectedDate, setSelectedDate, prevWeek, nextWeek, goToThisWeek } = useFinance();

  const handleDateChange = (e) => {
    if (e.target.value) {
      setSelectedDate(new Date(e.target.value));
    }
  };

  const formattedWeekText = formatWeekRangeLabel(weekRange.start, weekRange.end);
  const dateValueStr = format(selectedDate, 'yyyy-MM-dd');

  return (
    <div className="glass-card rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4 border border-slate-200 shadow-xs">
      
      {/* Left: Section Title */}
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600">
          <Calendar className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-base font-bold text-slate-800 leading-tight">
            Thời Gian Xem Báo Cáo
          </h3>
          <p className="text-xs text-slate-500">
            Dữ liệu thu nhập & chi tiêu theo từng chu kỳ 7 ngày
          </p>
        </div>
      </div>

      {/* Middle: Week Stepper (Prev / Label / Next) */}
      <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-xl border border-slate-200 w-full md:w-auto justify-between md:justify-start">
        <button
          onClick={prevWeek}
          title="Xem tuần trước"
          className="p-2 text-slate-600 hover:text-slate-900 hover:bg-white rounded-lg transition-colors shadow-2xs"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <span className="text-sm font-extrabold text-emerald-700 px-3 min-w-[200px] text-center">
          {formattedWeekText}
        </span>

        <button
          onClick={nextWeek}
          title="Xem tuần sau"
          className="p-2 text-slate-600 hover:text-slate-900 hover:bg-white rounded-lg transition-colors shadow-2xs"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Right: Quick Actions & Custom Date Filter */}
      <div className="flex items-center gap-2 w-full md:w-auto justify-end">
        
        {/* Reset to Current Week */}
        <button
          onClick={goToThisWeek}
          className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-50 rounded-xl border border-slate-200 transition-all shadow-xs"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Tuần này</span>
        </button>

        {/* Custom Date Input */}
        <div className="relative">
          <input
            type="date"
            value={dateValueStr}
            onChange={handleDateChange}
            className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:border-emerald-500 cursor-pointer shadow-xs"
            title="Chọn ngày bất kỳ để xem tuần tương ứng"
          />
        </div>

      </div>

    </div>
  );
};
