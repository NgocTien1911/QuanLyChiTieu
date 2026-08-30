import React from 'react';
import { useFinance } from '../../context/FinanceContext';
import { formatVND } from '../../utils/formatters';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { BarChart3 } from 'lucide-react';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const fullDay = payload[0]?.payload?.fullDay || label;
    const income = payload.find(p => p.dataKey === 'Thu')?.value || 0;
    const expense = payload.find(p => p.dataKey === 'Chi')?.value || 0;

    return (
      <div className="bg-white p-3 rounded-xl border border-slate-200 text-xs shadow-lg space-y-1">
        <p className="font-bold text-slate-800 mb-1 border-b border-slate-100 pb-1">{fullDay}</p>
        <p className="text-emerald-600 font-bold flex items-center justify-between gap-4">
          <span>Thu nhập (+):</span>
          <span>{formatVND(income)}</span>
        </p>
        <p className="text-rose-600 font-bold flex items-center justify-between gap-4">
          <span>Chi tiêu (-):</span>
          <span>{formatVND(expense)}</span>
        </p>
        <p className="text-slate-700 pt-1 border-t border-slate-100 flex items-center justify-between gap-4 font-bold">
          <span>Dòng tiền ròng:</span>
          <span className={income - expense >= 0 ? 'text-blue-600' : 'text-amber-600'}>
            {formatVND(income - expense)}
          </span>
        </p>
      </div>
    );
  }
  return null;
};

export const CashFlowChart = () => {
  const { weeklyChartData } = useFinance();

  return (
    <div className="glass-card rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-xs">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-blue-50 text-blue-600 border border-blue-200">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-base">Biểu Đồ Dòng Tiền Theo Ngày (T2 - CN)</h3>
            <p className="text-xs text-slate-500">So sánh Thu nhập (+) vs Chi tiêu (-) từng ngày trong tuần</p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs font-bold">
          <div className="flex items-center gap-1.5 text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
            Thu Nhập
          </div>
          <div className="flex items-center gap-1.5 text-rose-700 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-200/60">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
            Chi Tiêu
          </div>
        </div>
      </div>

      {/* Chart Container */}
      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={weeklyChartData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
            <XAxis 
              dataKey="day" 
              stroke="#64748b" 
              fontSize={12} 
              tickLine={false} 
              axisLine={false} 
            />
            <YAxis 
              stroke="#64748b" 
              fontSize={10} 
              tickLine={false} 
              axisLine={false}
              tickFormatter={(value) => {
                if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
                if (value >= 1000) return `${(value / 1000).toFixed(0)}k`;
                return value;
              }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="Thu" fill="#10b981" radius={[6, 6, 0, 0]} maxBarSize={36} />
            <Bar dataKey="Chi" fill="#f43f5e" radius={[6, 6, 0, 0]} maxBarSize={36} />
          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
};
