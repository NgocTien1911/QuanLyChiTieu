import React, { useState, useMemo } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { WeekNavigator } from '../Dashboard/WeekNavigator';
import { formatVND, formatDate } from '../../utils/formatters';
import { CATEGORIES } from '../../data/mockData';
import { 
  TrendingUp, 
  Plus, 
  Wallet, 
  Laptop, 
  Award, 
  Search, 
  Trash2, 
  Sparkles,
  ArrowUpRight,
  PieChart
} from 'lucide-react';

export const IncomeSection = () => {
  const { 
    incomeTransactions, 
    totalWeekIncome, 
    openAddModal, 
    deleteTransaction 
  } = useFinance();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('ALL');

  // Category breakdown calculation for Income
  const categoryBreakdown = useMemo(() => {
    const map = {};
    CATEGORIES.INCOME.forEach(cat => {
      map[cat.id] = { ...cat, total: 0, count: 0 };
    });

    incomeTransactions.forEach(tx => {
      const catId = map[tx.category] ? tx.category : 'khac_thu';
      map[catId].total += Number(tx.amount || 0);
      map[catId].count += 1;
    });

    return Object.values(map).map(cat => ({
      ...cat,
      percentage: totalWeekIncome > 0 ? Math.round((cat.total / totalWeekIncome) * 100) : 0
    })).sort((a, b) => b.total - a.total);
  }, [incomeTransactions, totalWeekIncome]);

  // Top income source
  const topSource = categoryBreakdown[0]?.total > 0 ? categoryBreakdown[0] : null;

  // Average per income record
  const avgIncome = incomeTransactions.length > 0 
    ? Math.round(totalWeekIncome / incomeTransactions.length) 
    : 0;

  // Filtered income list
  const filteredList = useMemo(() => {
    return incomeTransactions.filter(tx => {
      const matchesSearch = (tx.note || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                            (tx.categoryName || '').toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCat = selectedCategoryFilter === 'ALL' || tx.category === selectedCategoryFilter;
      return matchesSearch && matchesCat;
    });
  }, [incomeTransactions, searchTerm, selectedCategoryFilter]);

  return (
    <div className="space-y-6 pb-12 animate-fade-in">
      
      {/* Income Section Header Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-800 p-6 sm:p-8 rounded-3xl text-white shadow-lg shadow-emerald-600/15">
        <div className="absolute right-0 top-0 translate-x-6 -translate-y-6 w-56 h-56 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-emerald-100 text-xs font-semibold backdrop-blur-md">
              <TrendingUp className="w-4 h-4 text-emerald-200" />
              <span>Quản Lý Dòng Tiền Thu Nhập</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
              Kênh Dòng Tiền Vào (Income Hub)
            </h2>
            <p className="text-sm text-emerald-100/90 font-normal">
              Theo dõi chi tiết các nguồn thu từ lương, thù lao dự án, thưởng và thu nhập thụ động theo từng mốc thời gian.
            </p>
          </div>

          <button
            onClick={() => openAddModal('INCOME')}
            className="px-5 py-3 bg-white text-emerald-800 hover:bg-emerald-50 active:scale-95 font-bold text-xs rounded-2xl shadow-xl flex items-center gap-2 transition-all shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4 text-emerald-600" />
            <span>Thêm Khoản Thu Nhập</span>
          </button>
        </div>
      </div>

      {/* Week Navigator */}
      <WeekNavigator />

      {/* Income KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Income */}
        <div className="bg-white p-5 rounded-2xl border border-emerald-200/80 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Tổng Thu Nhập</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-emerald-600 tracking-tight">
            {formatVND(totalWeekIncome)}
          </p>
          <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md inline-block">
            {incomeTransactions.length} khoản thu tuần này
          </span>
        </div>

        {/* Card 2: Top Income Source */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Nguồn Thu Chiếm Ưu Thế</span>
            <div className="w-9 h-9 rounded-xl bg-teal-100 text-teal-600 flex items-center justify-center">
              <Wallet className="w-5 h-5" />
            </div>
          </div>
          <p className="text-lg font-bold text-slate-800 truncate">
            {topSource ? topSource.name : 'Chưa có'}
          </p>
          <p className="text-xs text-slate-500">
            {topSource ? `${formatVND(topSource.total)} (${topSource.percentage}%)` : '0 VNĐ'}
          </p>
        </div>

        {/* Card 3: Average Income per item */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Trung Bình / Giao Dịch</span>
            <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
              <Laptop className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-slate-800 tracking-tight">
            {formatVND(avgIncome)}
          </p>
          <span className="text-[11px] text-slate-400">Trung bình mỗi khoản thu nhập</span>
        </div>

        {/* Card 4: Total Records */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Số Lượt Ghi Nhận</span>
            <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-extrabold text-slate-800 tracking-tight">
            {incomeTransactions.length} <span className="text-xs font-normal text-slate-400">lần</span>
          </p>
          <span className="text-[11px] text-slate-400">Giao dịch thu vào tuần này</span>
        </div>
      </div>

      {/* Income Distribution breakdown */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
              <PieChart className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-800">Cơ Cấu Thu Nhập Theo Nguồn</h3>
              <p className="text-xs text-slate-500">Tỷ trọng đóng góp của từng nhóm thu nhập</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categoryBreakdown.map((cat) => (
            <div key={cat.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                  {cat.name}
                </span>
                <span className="text-emerald-600 font-extrabold">{cat.percentage}%</span>
              </div>
              <p className="text-base font-extrabold text-slate-800">
                {formatVND(cat.total)}
              </p>
              <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                <div 
                  className="h-full rounded-full transition-all duration-500" 
                  style={{ width: `${cat.percentage}%`, backgroundColor: cat.color }}
                />
              </div>
              <span className="text-[10px] text-slate-400">{cat.count} giao dịch</span>
            </div>
          ))}
        </div>
      </div>

      {/* Dedicated Income Transactions Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        {/* Table Filters Header */}
        <div className="p-5 border-b border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/50">
          <div>
            <h3 className="text-base font-extrabold text-slate-800">Danh Sách Khoản Thu Nhập</h3>
            <p className="text-xs text-slate-500">Hiển thị {filteredList.length} giao dịch thu nhập trong tuần</p>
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
                className="w-full pl-9 pr-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* Category Filter */}
            <select
              value={selectedCategoryFilter}
              onChange={(e) => setSelectedCategoryFilter(e.target.value)}
              className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-none focus:border-emerald-500"
            >
              <option value="ALL">Tất cả nguồn thu</option>
              {CATEGORIES.INCOME.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Table Body */}
        {filteredList.length === 0 ? (
          <div className="p-12 text-center text-slate-400 space-y-2">
            <p className="text-sm font-medium">Không tìm thấy khoản thu nhập nào trong tuần này.</p>
            <button
              onClick={() => openAddModal('INCOME')}
              className="text-xs text-emerald-600 hover:underline font-bold"
            >
              + Bấm vào đây để thêm khoản thu nhập mới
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
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-emerald-700 bg-emerald-50 border border-emerald-200/80 font-bold text-[11px]">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        {tx.categoryName || 'Thu nhập'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-700 font-medium">
                      {tx.note || 'Không có ghi chú'}
                    </td>
                    <td className="py-3.5 px-4 text-right font-extrabold text-emerald-600 whitespace-nowrap text-sm">
                      +{formatVND(tx.amount)}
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
