import React, { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { WeekNavigator } from '../Dashboard/WeekNavigator';
import { CashFlowChart } from '../Dashboard/CashFlowChart';
import { ExpenseCategoryBreakdown } from '../Dashboard/ExpenseCategoryBreakdown';
import { formatVND } from '../../utils/formatters';
import { parseISO, format } from 'date-fns';
import { 
  BarChart3, 
  Download, 
  ShieldCheck, 
  TrendingUp, 
  TrendingDown, 
  Activity, 
  CheckCircle2, 
  AlertTriangle,
  FileSpreadsheet,
  Calendar,
  ArrowDownCircle,
  ArrowUpCircle,
  Tag
} from 'lucide-react';

export const ReportsSection = () => {
  const { 
    totalWeekIncome, 
    totalWeekExpense, 
    netWeekSavings, 
    weeklyChartData,
    weekTransactions
  } = useFinance();

  const [isExporting, setIsExporting] = useState(false);

  // Calculate Savings Rate %
  const savingsRate = totalWeekIncome > 0 
    ? Math.round((netWeekSavings / totalWeekIncome) * 100) 
    : 0;

  // Calculate Financial Health Score (0 - 100)
  const healthScore = Math.min(100, Math.max(20, Math.round(50 + (savingsRate * 1.2))));

  const getHealthStatus = (score) => {
    if (score >= 80) return { label: 'Tài Chính Rất Lành Mạnh', color: 'text-emerald-600 bg-emerald-50 border-emerald-200', icon: CheckCircle2 };
    if (score >= 60) return { label: 'Tài Chính Tương Đối Ổn Định', color: 'text-blue-600 bg-blue-50 border-blue-200', icon: ShieldCheck };
    return { label: 'Cảnh Báo Dòng Tiền Chi Vượt Thu', color: 'text-rose-600 bg-rose-50 border-rose-200', icon: AlertTriangle };
  };

  const statusInfo = getHealthStatus(healthScore);
  const StatusIcon = statusInfo.icon;

  // Export to CSV function
  const handleExportCSV = () => {
    setIsExporting(true);
    setTimeout(() => {
      const headers = ['ID', 'Loại (Type)', 'Danh Mục', 'Số Tiền (VNĐ)', 'Ghi Chú', 'Ngày'];
      const rows = weekTransactions.map(tx => [
        tx.id || tx._id,
        tx.type === 'INCOME' ? 'Thu Nhập' : 'Chi Tiêu',
        tx.categoryName || '',
        tx.amount,
        `"${(tx.note || '').replace(/"/g, '""')}"`,
        tx.date
      ]);

      const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + 
        [headers.join(','), ...rows.map(r => r.join(','))].join('\n');

      const encodedUri = encodeURI(csvContent);
      const link = document.createElement('a');
      link.setAttribute('href', encodedUri);
      link.setAttribute('download', `FinFlow_VN_Report_${new Date().toISOString().slice(0, 10)}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setIsExporting(false);
    }, 600);
  };

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      
      {/* Header Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-700 via-purple-700 to-violet-900 p-6 sm:p-8 rounded-3xl text-white shadow-lg shadow-indigo-700/15">
        <div className="absolute right-0 top-0 translate-x-6 -translate-y-6 w-56 h-56 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-indigo-100 text-xs font-semibold backdrop-blur-md">
              <BarChart3 className="w-4 h-4 text-indigo-200" />
              <span>Báo Cáo & Phân Tích Dòng Tiền</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
              Báo Cáo Tài Chính Chuyên Sâu
            </h2>
            <p className="text-sm text-indigo-100/90 font-normal">
              Trực quan hóa xu hướng dòng tiền vào/ra, đánh giá sức khỏe tài chính và xuất dữ liệu báo cáo hàng tuần.
            </p>
          </div>

          <button
            onClick={handleExportCSV}
            disabled={isExporting}
            className="px-5 py-3 bg-white text-indigo-800 hover:bg-indigo-50 active:scale-95 font-bold text-xs rounded-2xl shadow-xl flex items-center gap-2 transition-all shrink-0 cursor-pointer disabled:opacity-50"
          >
            <Download className={`w-4 h-4 text-indigo-600 ${isExporting ? 'animate-bounce' : ''}`} />
            <span>{isExporting ? 'Đang Xuất File CSV...' : 'Xuất Báo Cáo CSV'}</span>
          </button>
        </div>
      </div>

      {/* Week Navigator */}
      <WeekNavigator />

      {/* Financial Health Scorecard */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        {/* Left: Score Badge */}
        <div className="flex items-center gap-4 border-b lg:border-b-0 lg:border-r border-slate-200 pb-4 lg:pb-0 lg:pr-6">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-500 text-white flex flex-col items-center justify-center shadow-lg shadow-indigo-500/20 shrink-0">
            <span className="text-2xl font-black">{healthScore}</span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-200">Point</span>
          </div>

          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Sức Khỏe Tài Chính</span>
            <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-bold border ${statusInfo.color}`}>
              <StatusIcon className="w-4 h-4" />
              <span>{statusInfo.label}</span>
            </div>
            <p className="text-xs text-slate-500">
              Đánh giá dựa trên tỷ lệ tích lũy và kiểm soát chi phí.
            </p>
          </div>
        </div>

        {/* Middle: Savings Rate */}
        <div className="space-y-2 border-b lg:border-b-0 lg:border-r border-slate-200 pb-4 lg:pb-0 lg:pr-6">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Tỷ Lệ Tiết Kiệm (Savings Rate)</span>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-slate-800">{savingsRate}%</span>
            <span className="text-xs text-slate-500 font-medium">trên tổng thu nhập</span>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full transition-all duration-500 ${
                savingsRate >= 30 ? 'bg-emerald-500' : savingsRate >= 0 ? 'bg-blue-500' : 'bg-rose-500'
              }`}
              style={{ width: `${Math.max(0, Math.min(100, savingsRate))}%` }}
            />
          </div>
        </div>

        {/* Right: Net Balance Summary */}
        <div className="space-y-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Dòng Tiền Ròng Thừa/Thiếu</span>
          <p className={`text-2xl font-extrabold tracking-tight ${netWeekSavings >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
            {netWeekSavings >= 0 ? '+' : ''}{formatVND(netWeekSavings)}
          </p>
          <p className="text-xs text-slate-500">
            = Tổng Thu ({formatVND(totalWeekIncome)}) - Tổng Chi ({formatVND(totalWeekExpense)})
          </p>
        </div>
      </div>

      {/* Dual Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CashFlowChart />
        <ExpenseCategoryBreakdown />
      </div>

      {/* Detailed Daily Cashflow Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-200/80 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-extrabold text-slate-800">Bảng Chi Tiết Dòng Tiền Theo Ngày Trong Tuần</h3>
            <p className="text-xs text-slate-500">Thống kê tổng số tiền Thu nhập & Chi tiêu từ Thứ 2 đến Chủ nhật dạng bảng</p>
          </div>

          <button
            onClick={handleExportCSV}
            className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer self-start sm:self-auto"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
            <span>Tải CSV</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200/80 bg-slate-50 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-3.5 px-4 whitespace-nowrap">Thứ / Ngày</th>
                <th className="py-3.5 px-4 text-center whitespace-nowrap">Giao Dịch</th>
                <th className="py-3.5 px-4 text-right text-emerald-600 whitespace-nowrap">Tổng Thu (VNĐ)</th>
                <th className="py-3.5 px-4 text-right text-rose-600 whitespace-nowrap">Tổng Chi (VNĐ)</th>
                <th className="py-3.5 px-4 text-center whitespace-nowrap">Dòng Tiền Ròng</th>
                <th className="py-3.5 px-4">Ghi Chú & Chi Tiết Phát Sinh</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {weeklyChartData.map((row, idx) => {
                const diff = row.Thu - row.Chi;
                
                // Filter transactions for this day
                const dayTxs = weekTransactions.filter(tx => {
                  if (!tx.date) return false;
                  try {
                    const txDateStr = format(parseISO(tx.date), 'yyyy-MM-dd');
                    return txDateStr === row.dateStr;
                  } catch (e) {
                    return false;
                  }
                });

                return (
                  <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                    {/* Day Column */}
                    <td className="py-4 px-4 font-bold text-slate-800 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 font-black text-xs flex items-center justify-center border border-slate-200">
                          {row.day}
                        </span>
                        <span className="font-extrabold text-slate-700">{row.fullDay}</span>
                      </div>
                    </td>

                    {/* Tx Count Column */}
                    <td className="py-4 px-4 text-center whitespace-nowrap">
                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                        dayTxs.length > 0 ? 'bg-indigo-50 text-indigo-700 border border-indigo-200' : 'bg-slate-100 text-slate-400'
                      }`}>
                        {dayTxs.length} giao dịch
                      </span>
                    </td>

                    {/* Total Income Column */}
                    <td className="py-4 px-4 text-right font-extrabold text-emerald-600 whitespace-nowrap text-sm">
                      {row.Thu > 0 ? `+${formatVND(row.Thu)}` : '0 đ'}
                    </td>

                    {/* Total Expense Column */}
                    <td className="py-4 px-4 text-right font-extrabold text-rose-600 whitespace-nowrap text-sm">
                      {row.Chi > 0 ? `-${formatVND(row.Chi)}` : '0 đ'}
                    </td>

                    {/* Net Cashflow Column */}
                    <td className="py-4 px-4 text-center whitespace-nowrap">
                      <span className={`px-2.5 py-1 rounded-lg font-extrabold text-xs border inline-block ${
                        diff > 0 ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 
                        diff < 0 ? 'bg-rose-50 text-rose-700 border-rose-200' : 
                        'bg-slate-100 text-slate-500 border-slate-200'
                      }`}>
                        {diff > 0 ? `+${formatVND(diff)}` : diff < 0 ? formatVND(diff) : '0 đ'}
                      </span>
                    </td>

                    {/* Transaction Items Detail Column */}
                    <td className="py-4 px-4">
                      {dayTxs.length === 0 ? (
                        <span className="text-slate-400 italic font-medium">
                          Không có giao dịch thu/chi phát sinh trong ngày này.
                        </span>
                      ) : (
                        <div className="space-y-1.5 min-w-[260px]">
                          {dayTxs.map((tx) => (
                            <div key={tx.id || tx._id} className="flex items-center justify-between gap-3 text-xs bg-slate-50 p-2 rounded-xl border border-slate-200/70 hover:bg-slate-100/80 transition-colors">
                              <div className="flex items-center gap-2 min-w-0">
                                <span className={`w-2 h-2 rounded-full shrink-0 ${tx.type === 'INCOME' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                                <span className="font-extrabold text-slate-800 truncate max-w-[180px]" title={tx.note || tx.categoryName}>
                                  {tx.note || tx.categoryName || 'Không có ghi chú'}
                                </span>
                                <span className="text-[10px] text-slate-500 bg-white px-1.5 py-0.5 rounded-md border border-slate-200 shrink-0 font-medium">
                                  {tx.categoryName || (tx.type === 'INCOME' ? 'Thu nhập' : 'Chi tiêu')}
                                </span>
                              </div>
                              <span className={`font-extrabold shrink-0 ${tx.type === 'INCOME' ? 'text-emerald-600' : 'text-rose-600'}`}>
                                {tx.type === 'INCOME' ? '+' : '-'}{formatVND(tx.amount)}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
