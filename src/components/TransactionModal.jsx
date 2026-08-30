import React, { useState, useEffect } from 'react';
import { useFinance } from '../context/FinanceContext';
import { CATEGORIES } from '../data/mockData';
import { formatVND } from '../utils/formatters';
import { X, ArrowDownCircle, ArrowUpCircle, Calendar, FileText, Tag, DollarSign } from 'lucide-react';
import { format } from 'date-fns';

export const TransactionModal = () => {
  const { isModalOpen, closeAddModal, modalDefaultType, addTransaction } = useFinance();

  const [type, setType] = useState('EXPENSE');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [note, setNote] = useState('');
  const [date, setDate] = useState('');

  useEffect(() => {
    if (isModalOpen) {
      setType(modalDefaultType);
      setAmount('');
      setNote('');
      // Default date to current local date (format yyyy-MM-dd)
      const nowStr = format(new Date(), 'yyyy-MM-dd');
      setDate(nowStr);
      
      // Default category
      const availableCategories = modalDefaultType === 'INCOME' ? CATEGORIES.INCOME : CATEGORIES.EXPENSE;
      setCategory(availableCategories[0].id);
    }
  }, [isModalOpen, modalDefaultType]);

  // Update default category when type changes
  const handleTypeChange = (newType) => {
    setType(newType);
    const availableCategories = newType === 'INCOME' ? CATEGORIES.INCOME : CATEGORIES.EXPENSE;
    setCategory(availableCategories[0].id);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const numAmount = parseFloat(amount);

    if (!numAmount || numAmount <= 0) {
      alert('Vui lòng nhập số tiền hợp lệ lớn hơn 0');
      return;
    }

    const categoryList = type === 'INCOME' ? CATEGORIES.INCOME : CATEGORIES.EXPENSE;
    const matchedCategory = categoryList.find(c => c.id === category) || categoryList[0];

    addTransaction({
      type,
      category: matchedCategory.id,
      categoryName: matchedCategory.name,
      amount: numAmount,
      note: note.trim() || matchedCategory.name,
      date: date ? new Date(date).toISOString() : new Date().toISOString(),
    });

    closeAddModal();
  };

  if (!isModalOpen) return null;

  const currentCategories = type === 'INCOME' ? CATEGORIES.INCOME : CATEGORIES.EXPENSE;
  const numAmount = parseFloat(amount) || 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-fade-in">
      <div className="relative w-full max-w-lg bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-2xl">
        
        {/* Close Button */}
        <button
          onClick={closeAddModal}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <h2 className="text-xl font-extrabold text-slate-800 mb-6 flex items-center gap-2">
          {type === 'INCOME' ? (
            <ArrowDownCircle className="w-6 h-6 text-emerald-600" />
          ) : (
            <ArrowUpCircle className="w-6 h-6 text-rose-600" />
          )}
          Nhập Giao Dịch Mới (VNĐ)
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Type Selector (Thu Nhập vs Chi Tiêu) */}
          <div className="grid grid-cols-2 gap-2 p-1.5 bg-slate-100 rounded-xl border border-slate-200">
            <button
              type="button"
              onClick={() => handleTypeChange('INCOME')}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all ${
                type === 'INCOME'
                  ? 'bg-white text-emerald-700 border border-emerald-200 shadow-xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <ArrowDownCircle className="w-4 h-4" />
              <span>Thu Nhập (+)</span>
            </button>

            <button
              type="button"
              onClick={() => handleTypeChange('EXPENSE')}
              className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-bold transition-all ${
                type === 'EXPENSE'
                  ? 'bg-white text-rose-700 border border-rose-200 shadow-xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <ArrowUpCircle className="w-4 h-4" />
              <span>Chi Tiêu (-)</span>
            </button>
          </div>

          {/* Amount Input */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5 flex items-center gap-1.5">
              <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
              Số tiền (VNĐ) *
            </label>
            <div className="relative">
              <input
                type="number"
                min="0"
                step="1000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Ví dụ: 500000"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-lg font-extrabold placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:bg-white transition-colors"
                autoFocus
                required
              />
              <span className="absolute right-4 top-3.5 text-sm font-bold text-slate-400">
                VNĐ
              </span>
            </div>
            {/* Live VND preview */}
            {numAmount > 0 && (
              <p className="mt-1 text-xs font-bold text-emerald-600">
                👉 Xem trước: <span>{formatVND(numAmount)}</span>
              </p>
            )}
          </div>

          {/* Category Dropdown */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5 flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-blue-600" />
              Danh mục {type === 'INCOME' ? 'Thu' : 'Chi'} *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm font-medium focus:outline-none focus:border-emerald-500 focus:bg-white transition-colors"
            >
              {currentCategories.map((cat) => (
                <option key={cat.id} value={cat.id} className="bg-white text-slate-800">
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Date Picker (Only Date, No Time) */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-purple-600" />
              Ngày phát sinh
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm font-medium focus:outline-none focus:border-emerald-500 focus:bg-white transition-colors cursor-pointer"
            />
          </div>

          {/* Note Input */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-amber-600" />
              Ghi chú / Nội dung
            </label>
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ví dụ: Ăn trưa bún bò, Tiền thưởng..."
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:bg-white transition-colors"
            />
          </div>

          {/* Submit & Cancel Buttons */}
          <div className="flex items-center gap-3 pt-4">
            <button
              type="button"
              onClick={closeAddModal}
              className="flex-1 py-2.5 text-sm font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
            >
              Hủy
            </button>

            <button
              type="submit"
              className={`flex-1 py-2.5 text-sm font-extrabold text-white rounded-xl shadow-md transition-all active:scale-95 ${
                type === 'INCOME'
                  ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/20'
                  : 'bg-rose-600 hover:bg-rose-700 shadow-rose-600/20'
              }`}
            >
              Xác Nhận Thêm
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
