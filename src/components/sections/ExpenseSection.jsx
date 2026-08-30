import React, { useState, useMemo } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { WeekNavigator } from '../Dashboard/WeekNavigator';
import { formatVND, formatDate } from '../../utils/formatters';
import { CATEGORIES } from '../../data/mockData';
import { 
  TrendingDown, 
  Plus, 
  Utensils, 
  Car, 
  Search, 
  Trash2, 
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  PieChart,
  Sliders
} from 'lucide-react';

export const ExpenseSection = () => {
  const { 
    expenseTransactions, 
    totalWeekExpense, 
    categoryExpenses,
    budgetAlertSummary,
    openAddModal, 
    openBudgetModal,
    deleteTransaction 
  } = useFinance();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('ALL');

  // Top spending category
  const sortedCategories = useMemo(() => {
    return [...categoryExpenses].sort((a, b) => b.total - a.total);
  }, [categoryExpenses]);

  const topExpenseCategory = sortedCategories[0]?.total > 0 ? sortedCategories[0] : null;

  // Daily average (7 days in week)
  const dailyAverage = Math.round(totalWeekExpense / 7);

  // Filtered expense list
  const filteredList = useMemo(() => {
    return expenseTransactions.filter(tx => {
      const matchesSearch = (tx.note || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                            (tx.categoryName || '').toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCat = selectedCategoryFilter === 'ALL' || tx.category === selectedCategoryFilter;
      return matchesSearch && matchesCat;
    });
  }, [expenseTransactions, searchTerm, selectedCategoryFilter]);

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      
      {/* Expense Section Header Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-rose-600 via-rose-700 to-pink-800 p-6 sm:p-8 rounded-3xl text-white shadow-lg shadow-rose-600/15">
        <div className="absolute right-0 top-0 translate-x-6 -translate-y-6 w-56 h-56 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-rose-100 text-xs font-semibold backdrop-blur-md">
              <TrendingDown className="w-4 h-4 text-rose-200" />
              <span>Quản Lý Kênh Chi Tiêu</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
              Kiểm Soát Hạn Mức Chi Tiêu (Expense Hub)
            </h2>
            <p className="text-sm text-rose-100/90 font-normal">
              Theo dõi chi tiết các khoản chi sinh hoạt, ăn uống, hóa đơn và di chuyển. Giúp bạn tránh bội chi định mức.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={openBudgetModal}
              className="px-4 py-3 bg-white/15 hover:bg-white/25 border border-white/30 text-white font-bold text-xs rounded-2xl backdrop-blur-md flex items-center gap-2 transition-all cursor-pointer"
            >
              <Sliders className="w-4 h-4" />
              <span>Cấu Hình Ngân Sách</span>
            </button>

            <button
              onClick={() => openAddModal('EXPENSE')}
              className="px-5 py-3 bg-white text-rose-700 hover:bg-rose-50 active:scale-95 font-bold text-xs rounded-2xl shadow-xl flex items-center gap-2 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4 text-rose-600" />
              <span>Thêm Khoản Chi Tiêu</span>
            </button>
          </div>
        </div>
      </div>

      {/* Prominent Budget Alert Banner (Shown if any category is >=75% or >=100%) */}
      {budgetAlertSummary.hasAlerts && (
        <div className={`p-4 rounded-2xl border shadow-sm flex items-start gap-3.5 transition-all ${
          budgetAlertSummary.exceededCount > 0 
            ? 'bg-rose-50 border-rose-300 text-rose-900' 
            : 'bg-amber-50 border-amber-300 text-amber-900'
        }`}>
          <AlertTriangle className={`w-5 h-5 shrink-0 mt-0.5 ${
            budgetAlertSummary.exceededCount > 0 ? 'text-rose-600 animate-bounce' : 'text-amber-600'
          }`} />
          <div className="space-y-1 text-xs">
            <h4 className="font-extrabold text-sm">
              {budgetAlertSummary.exceededCount > 0 
                ? `⚠️ CẢNH BÁO BỘI CHI (${budgetAlertSummary.exceededCount} danh mục vượt hạn mức)`
                : `⚡ CHÚ Ý HẠN MỨC (${budgetAlertSummary.warningCount} danh mục sắp chạm định mức)`
              }
            </h4>
            <div className="flex flex-wrap gap-2 pt-1">
              {budgetAlertSummary.exceeded.map(c => (
                <span key={c.id} className="px-2.5 py-1 rounded-lg bg-rose-200/80 border border-rose-300 font-bold text-rose-900">
                  🔴 {c.name}: Chi {formatVND(c.total)} (Vượt +{formatVND(c.overAmount)})
                </span>
              ))}
              {budgetAlertSummary.warnings.map(c => (
                <span key={c.id} className="px-2.5 py-1 rounded-lg bg-amber-200/80 border border-amber-300 font-bold text-amber-900">
                  🟡 {c.name}: Chi {formatVND(c.total)} ({c.budgetPercent}% định mức)
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Week Navigator */}
      <WeekNavigator />

      {/* Expense KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Expense */}
        <div className="bg-white p-5 rounded-2xl border border-rose-200/80 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Tổng Chi Tiêu</span>
            <div className="w-9 h-9 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center">
              <TrendingDown className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-rose-600 tracking-tight">
            {formatVND(totalWeekExpense)}
          </p>
          <span className="text-[11px] font-medium text-rose-700 bg-rose-50 px-2 py-0.5 rounded-md inline-block">
            {expenseTransactions.length} khoản chi tuần này
          </span>
        </div>

        {/* Card 2: Top Expense Category */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Danh Mục Tiêu Tốn Nhất</span>
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
              <Utensils className="w-5 h-5" />
            </div>
          </div>
          <p className="text-lg font-bold text-slate-800 truncate">
            {topExpenseCategory ? topExpenseCategory.name : 'Chưa có'}
          </p>
          <p className="text-xs text-slate-500">
            {topExpenseCategory ? `${formatVND(topExpenseCategory.total)} (${topExpenseCategory.percentage}%)` : '0 VNĐ'}
          </p>
        </div>

        {/* Card 3: Daily Average */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Trung Bình / Ngày</span>
            <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
              <Car className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-slate-800 tracking-tight">
            {formatVND(dailyAverage)}
          </p>
          <span className="text-[11px] text-slate-400">Ước tính mức chi mỗi ngày</span>
        </div>

        {/* Card 4: Dynamic Budget Warning Status */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Cảnh Báo Hạn Mức</span>
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
              budgetAlertSummary.exceededCount > 0 
                ? 'bg-rose-100 text-rose-600 animate-pulse' 
                : budgetAlertSummary.warningCount > 0 
                ? 'bg-amber-100 text-amber-600' 
                : 'bg-emerald-100 text-emerald-600'
            }`}>
              {budgetAlertSummary.hasAlerts ? (
                <AlertTriangle className="w-5 h-5" />
              ) : (
                <CheckCircle2 className="w-5 h-5" />
              )}
            </div>
          </div>
          <p className={`text-lg font-bold ${
            budgetAlertSummary.exceededCount > 0 
              ? 'text-rose-600' 
              : budgetAlertSummary.warningCount > 0 
              ? 'text-amber-600' 
              : 'text-emerald-600'
          }`}>
            {budgetAlertSummary.exceededCount > 0 
              ? 'Vượt Định Mức!' 
              : budgetAlertSummary.warningCount > 0 
              ? 'Gần Chạm Hạn Mức' 
              : 'Trong Kiểm Soát'}
          </p>
          <span className="text-[11px] text-slate-500">
            {budgetAlertSummary.exceededCount > 0 
              ? `${budgetAlertSummary.exceededCount} danh mục vượt ngân sách` 
              : budgetAlertSummary.warningCount > 0 
              ? `${budgetAlertSummary.warningCount} danh mục đạt ≥75%` 
              : 'Không có danh mục nào vượt định mức'}
          </span>
        </div>
      </div>

      {/* Category Budget & Progress Breakdown */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center font-bold">
              <PieChart className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-800">Cơ Cấu Chi Tiêu & Định Mức Ngân Sách</h3>
              <p className="text-xs text-slate-500">So sánh chi thực tế với hạn mức kế hoạch hàng tuần</p>
            </div>
          </div>

          <button
            onClick={openBudgetModal}
            className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl flex items-center gap-2 transition-colors cursor-pointer self-start sm:self-auto"
          >
            <Sliders className="w-3.5 h-3.5 text-slate-500" />
            <span>Chỉnh Sửa Ngân Sách</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {categoryExpenses.map((cat) => {
            const budgetLimit = cat.budget || 2000000;
            const budgetPercent = cat.budgetPercent;
            const isExceeded = cat.alertLevel === 'EXCEEDED';
            const isWarning = cat.alertLevel === 'WARNING';

            return (
              <div 
                key={cat.id} 
                className={`p-4 rounded-2xl border transition-all space-y-3 ${
                  isExceeded 
                    ? 'bg-rose-50/50 border-rose-300 shadow-xs' 
                    : isWarning 
                    ? 'bg-amber-50/40 border-amber-200' 
                    : 'bg-slate-50 border-slate-200/80'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 font-extrabold text-xs text-slate-800">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
                    {cat.name}
                  </span>
                  <span className={`text-xs font-bold ${
                    isExceeded ? 'text-rose-600 font-black' : isWarning ? 'text-amber-700' : 'text-slate-600'
                  }`}>
                    {formatVND(cat.total)} / <span className="text-slate-400 font-normal">{formatVND(budgetLimit)}</span>
                  </span>
                </div>

                {/* Progress Meter Bar */}
                <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden relative">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${
                      isExceeded 
                        ? 'bg-rose-600 shadow-sm shadow-rose-600/50' 
                        : isWarning 
                        ? 'bg-amber-500' 
                        : 'bg-emerald-500'
                    }`}
                    style={{ width: `${Math.min(100, budgetPercent)}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>Chiếm {cat.percentage}% tổng chi</span>
                  <span className={`font-extrabold ${
                    isExceeded 
                      ? 'text-rose-600' 
                      : isWarning 
                      ? 'text-amber-700 font-bold' 
                      : 'text-emerald-600 font-semibold'
                  }`}>
                    {isExceeded 
                      ? `⚠️ Vượt ${budgetPercent}% (Bội chi +${formatVND(cat.overAmount)})` 
                      : `Đã chi ${budgetPercent}% định mức`
                    }
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Dedicated Expense Transactions Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        {/* Table Filters Header */}
        <div className="p-5 border-b border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/50">
          <div>
            <h3 className="text-base font-extrabold text-slate-800">Danh Sách Khoản Chi Tiêu</h3>
            <p className="text-xs text-slate-500">Hiển thị {filteredList.length} giao dịch chi tiêu trong tuần</p>
          </div>

          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative w-full sm:w-48">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Tìm ghi chú..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-rose-500"
              />
            </div>

            {/* Category Filter */}
            <select
              value={selectedCategoryFilter}
              onChange={(e) => setSelectedCategoryFilter(e.target.value)}
              className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:border-rose-500"
            >
              <option value="ALL">Tất cả danh mục chi</option>
              {CATEGORIES.EXPENSE.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Table Body */}
        {filteredList.length === 0 ? (
          <div className="p-12 text-center text-slate-400 space-y-2">
            <p className="text-sm font-medium">Không tìm thấy khoản chi tiêu nào trong tuần này.</p>
            <button
              onClick={() => openAddModal('EXPENSE')}
              className="text-xs text-rose-600 hover:underline font-bold"
            >
              + Bấm vào đây để thêm khoản chi tiêu mới
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200/80 bg-slate-50 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  <th className="py-3 px-4">Ngày</th>
                  <th className="py-3 px-4">Danh Mục</th>
                  <th className="py-3 px-4">Ghi Chú</th>
                  <th className="py-3 px-4 text-right">Số Tiền (VNĐ)</th>
                  <th className="py-3 px-4 text-center">Thao Tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {filteredList.map((tx) => (
                  <tr key={tx.id || tx._id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-slate-600 whitespace-nowrap">
                      {formatDate(tx.date)}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-rose-700 bg-rose-50 border border-rose-200/80 font-bold text-[11px]">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                        {tx.categoryName || 'Chi tiêu'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-700 font-medium">
                      {tx.note || 'Không có ghi chú'}
                    </td>
                    <td className="py-3.5 px-4 text-right font-extrabold text-rose-600 whitespace-nowrap text-sm">
                      -{formatVND(tx.amount)}
                    </td>
                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <button
                        onClick={() => deleteTransaction(tx.id || tx._id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                        title="Xóa giao dịch"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};
