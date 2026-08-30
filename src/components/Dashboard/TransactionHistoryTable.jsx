import React, { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { formatVND, formatDateTime } from '../../utils/formatters';
import { History, Search, Filter, Trash2, ArrowDownCircle, ArrowUpCircle } from 'lucide-react';

export const TransactionHistoryTable = () => {
  const { weekTransactions, deleteTransaction } = useFinance();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('ALL'); // ALL, INCOME, EXPENSE

  const filteredTransactions = weekTransactions.filter(tx => {
    const matchesSearch = (tx.note || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                          (tx.categoryName || '').toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'ALL' || tx.type === filterType;
    return matchesSearch && matchesType;
  });

  const handleDelete = (id, note) => {
    if (window.confirm(`Xóa giao dịch "${note || 'này'}"?`)) {
      deleteTransaction(id);
    }
  };

  return (
    <div className="glass-card rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-xs">
      
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
        
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-purple-50 text-purple-600 border border-purple-200">
            <History className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-base">Lịch Sử Giao Dịch Tuần Chọn</h3>
            <p className="text-xs text-slate-500">Hiển thị các phát sinh thu chi có thể tìm kiếm & lọc</p>
          </div>
        </div>

        {/* Search & Filter Inputs */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Search Input */}
          <div className="relative flex-1 sm:flex-none min-w-[200px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Tìm theo ghi chú, danh mục..."
              className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:bg-white transition-colors"
            />
          </div>

          {/* Type Filter Buttons */}
          <div className="flex items-center gap-1 p-1 bg-slate-100/90 rounded-xl border border-slate-200 text-xs">
            <button
              onClick={() => setFilterType('ALL')}
              className={`px-3 py-1 rounded-lg font-medium transition-all ${
                filterType === 'ALL'
                  ? 'bg-white text-slate-800 font-bold shadow-xs border border-slate-200/80'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Tất cả
            </button>
            <button
              onClick={() => setFilterType('INCOME')}
              className={`px-3 py-1 rounded-lg font-medium transition-all ${
                filterType === 'INCOME'
                  ? 'bg-emerald-100 text-emerald-800 font-bold border border-emerald-200'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Thu nhập
            </button>
            <button
              onClick={() => setFilterType('EXPENSE')}
              className={`px-3 py-1 rounded-lg font-medium transition-all ${
                filterType === 'EXPENSE'
                  ? 'bg-rose-100 text-rose-800 font-bold border border-rose-200'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Chi tiêu
            </button>
          </div>
        </div>

      </div>

      {/* Table */}
      {filteredTransactions.length === 0 ? (
        <div className="py-12 text-center text-slate-400">
          <p className="text-sm font-medium">Không tìm thấy giao dịch nào phù hợp</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider font-bold">
                <th className="py-3 px-4">Thời gian</th>
                <th className="py-3 px-4">Loại & Danh mục</th>
                <th className="py-3 px-4">Nội dung / Ghi chú</th>
                <th className="py-3 px-4 text-right">Số tiền (VNĐ)</th>
                <th className="py-3 px-4 text-center">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTransactions.map((tx) => {
                const isIncome = tx.type === 'INCOME';
                return (
                  <tr key={tx.id} className="hover:bg-slate-50/80 transition-colors group">
                    {/* Date */}
                    <td className="py-3.5 px-4 text-slate-600 font-medium whitespace-nowrap">
                      {formatDateTime(tx.date)}
                    </td>

                    {/* Type & Category */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        {isIncome ? (
                          <ArrowDownCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                        ) : (
                          <ArrowUpCircle className="w-4 h-4 text-rose-600 shrink-0" />
                        )}
                        <span className={`font-bold ${isIncome ? 'text-emerald-700' : 'text-rose-700'}`}>
                          {tx.categoryName}
                        </span>
                      </div>
                    </td>

                    {/* Note */}
                    <td className="py-3.5 px-4 text-slate-800 font-medium max-w-xs truncate">
                      {tx.note || '-'}
                    </td>

                    {/* Amount */}
                    <td className={`py-3.5 px-4 text-right font-extrabold whitespace-nowrap ${
                      isIncome ? 'text-emerald-600' : 'text-rose-600'
                    }`}>
                      {isIncome ? '+' : '-'}{formatVND(tx.amount)}
                    </td>

                    {/* Action */}
                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <button
                        onClick={() => handleDelete(tx.id, tx.note)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                        title="Xóa giao dịch"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
};
