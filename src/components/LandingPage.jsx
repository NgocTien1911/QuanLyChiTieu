import React from 'react';
import { useFinance } from '../context/FinanceContext';
import { formatVND } from '../utils/formatters';
import { 
  Wallet, 
  ShieldCheck, 
  TrendingUp, 
  PieChart, 
  Calendar, 
  BarChart2, 
  ArrowRight, 
  CheckCircle2, 
  Zap, 
  Sparkles,
  Keyboard,
  Database,
  Lock
} from 'lucide-react';

export const LandingPage = () => {
  const { 
    setActiveTab, 
    totalWeekIncome, 
    totalWeekExpense, 
    netWeekSavings, 
    openAddModal,
    openKeyboardHelp,
    isMongoConnected
  } = useFinance();

  return (
    <div className="space-y-16 py-4 pb-16 animate-fade-in relative overflow-hidden">
      
      {/* Background Ambient Orbs for Luxury Glassmorphism */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-emerald-400/20 rounded-full blur-3xl pointer-events-none animate-float-slow" />
      <div className="absolute top-60 right-10 w-80 h-80 bg-teal-400/15 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-40 left-10 w-72 h-72 bg-indigo-400/15 rounded-full blur-3xl pointer-events-none animate-float-slow" />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-10 pb-14 rounded-3xl bg-gradient-to-b from-white/90 via-slate-50/80 to-white/90 backdrop-blur-xl border border-white/60 px-6 sm:px-12 text-center shadow-xl">
        
        <div className="relative z-10 max-w-4xl mx-auto space-y-7">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50/90 border border-emerald-200/80 text-emerald-700 text-xs font-extrabold shadow-xs backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-emerald-600 animate-spin-slow" />
            <span>Nền Tảng Quản Lý Tài Chính Cá Nhân VNĐ Thế Hệ Mới</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tight leading-tight">
            Quản Lý Thu Chi Tuần <br />
            <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-cyan-600 bg-clip-text text-transparent">
              Tối Ưu & Thời Gian Thực
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-medium">
            Kiểm soát hoàn toàn thu nhập, tự động tính toán 4 danh mục chi tiêu và phân tích biểu đồ dòng tiền theo từng tuần với chuẩn tiền tệ VNĐ.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={() => setActiveTab('dashboard')}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-extrabold text-base rounded-2xl shadow-xl shadow-emerald-600/25 flex items-center justify-center gap-2.5 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <span>Khám Phá Dashboard Ngay</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              onClick={() => openAddModal('EXPENSE')}
              className="w-full sm:w-auto px-6 py-4 bg-white/90 hover:bg-slate-100/90 text-slate-800 font-extrabold text-base rounded-2xl border border-slate-200/90 shadow-md flex items-center justify-center gap-2 transition-all duration-200 hover:scale-105 cursor-pointer"
            >
              <Zap className="w-5 h-5 text-amber-500" />
              <span>Nhập Giao Dịch Nhanh</span>
            </button>
          </div>

          {/* Live Preview Metric Card with Glassmorphism */}
          <div className="pt-6 max-w-2xl mx-auto">
            <div className="glass-luxury rounded-3xl p-6 border border-white/80 shadow-2xl text-left grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-white/90 border border-emerald-100 shadow-xs hover:scale-105 transition-transform">
                <span className="text-[11px] text-emerald-700 font-extrabold tracking-wider uppercase block">THU NHẬP TUẦN</span>
                <span className="text-xl font-black text-slate-900 tracking-tight">{formatVND(totalWeekIncome)}</span>
              </div>

              <div className="p-4 rounded-2xl bg-white/90 border border-rose-100 shadow-xs hover:scale-105 transition-transform">
                <span className="text-[11px] text-rose-700 font-extrabold tracking-wider uppercase block">CHI TIÊU TUẦN</span>
                <span className="text-xl font-black text-slate-900 tracking-tight">{formatVND(totalWeekExpense)}</span>
              </div>

              <div className="p-4 rounded-2xl bg-white/90 border border-blue-100 shadow-xs hover:scale-105 transition-transform">
                <span className="text-[11px] text-blue-700 font-extrabold tracking-wider uppercase block">DÒNG TIỀN RÒNG</span>
                <span className="text-xl font-black text-slate-900 tracking-tight">{formatVND(netWeekSavings)}</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Feature Highlights Grid with 3D Hover Glass Cards */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Tính Năng Nổi Bật Dành Cho Bạn
          </h2>
          <p className="text-sm text-slate-500 font-medium">
            Mọi công cụ bạn cần để xây dựng thói quen tài chính tích cực
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Feature 1 */}
          <div className="glass-luxury rounded-3xl p-6 border border-white/70 hover:border-emerald-300 transition-all duration-300 group shadow-lg hover:shadow-2xl hover:shadow-emerald-500/10 hover:-translate-y-2">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 border border-emerald-200 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-xs">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-800 mb-2">Thu Nhập Thời Gian Thực</h3>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              Cập nhật ngay lập tức các khoản thu nhập từ Lương, Freelance, Thưởng và Thu nhập thụ động.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="glass-luxury rounded-3xl p-6 border border-white/70 hover:border-rose-300 transition-all duration-300 group shadow-lg hover:shadow-2xl hover:shadow-rose-500/10 hover:-translate-y-2">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 border border-rose-200 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-xs">
              <PieChart className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-800 mb-2">Phân Loại 4 Danh Mục</h3>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              Tự động tính toán và hiển thị tiến độ hạn mức chi theo Ăn uống, Di chuyển, Hóa đơn và Chi tiêu khác.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="glass-luxury rounded-3xl p-6 border border-white/70 hover:border-blue-300 transition-all duration-300 group shadow-lg hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2">
            <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 border border-blue-200 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-xs">
              <Calendar className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-800 mb-2">Bộ Lọc Tuần Thông Minh</h3>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              Dễ dàng xem lại các khoản thu chi của Tuần này, Tuần trước hoặc chuyển đổi giữa các tuần trong năm.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="glass-luxury rounded-3xl p-6 border border-white/70 hover:border-purple-300 transition-all duration-300 group shadow-lg hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-2">
            <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-600 border border-purple-200 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-xs">
              <BarChart2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-800 mb-2">Biểu Đồ & Báo Cáo CSV</h3>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              Biểu đồ trực quan dòng tiền Thu vs Chi từng ngày, đánh giá chỉ số sức khỏe tài chính và tải báo cáo CSV.
            </p>
          </div>

        </div>
      </section>

      {/* Keyboard Shortcuts Feature Section */}
      <section className="bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-950 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-10 -translate-y-10 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
              <Keyboard className="w-4 h-4" />
              <span>Keyboard Support Pro</span>
            </div>
            <h3 className="text-2xl font-extrabold text-white leading-tight">
              Thao Tác Siêu Tốc Bằng Phím Tắt Bàn Phím
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed font-medium">
              Nhấn <kbd className="px-2 py-0.5 bg-white/20 rounded text-white font-mono font-bold">Ctrl+I</kbd> để thêm Thu Nhập, <kbd className="px-2 py-0.5 bg-white/20 rounded text-white font-mono font-bold">Ctrl+E</kbd> để thêm Chi Tiêu, phím <kbd className="px-2 py-0.5 bg-white/20 rounded text-white font-mono font-bold">1-5</kbd> để chuyển tab hoặc bấm <kbd className="px-2 py-0.5 bg-white/20 rounded text-white font-mono font-bold">?</kbd> để mở hướng dẫn.
            </p>
          </div>

          <button
            type="button"
            onClick={openKeyboardHelp}
            className="px-6 py-3.5 bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-extrabold text-xs rounded-2xl shadow-xl shadow-emerald-500/30 flex items-center gap-2 transition-all shrink-0 cursor-pointer"
          >
            <Keyboard className="w-4 h-4" />
            <span>Bấm '?' Xem Bảng Phím Tắt</span>
          </button>
        </div>
      </section>

      {/* Trust & Guarantees */}
      <section className="glass-luxury rounded-3xl p-8 border border-white/80 shadow-lg grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        <div className="flex flex-col items-center space-y-2">
          <ShieldCheck className="w-8 h-8 text-emerald-600" />
          <h4 className="font-extrabold text-slate-800 text-base">Bảo Mật An Toàn 100%</h4>
          <p className="text-xs text-slate-500 font-medium">Dữ liệu đồng bộ trực tiếp MongoDB Atlas bảo mật hoặc LocalStorage cá nhân.</p>
        </div>

        <div className="flex flex-col items-center space-y-2">
          <Wallet className="w-8 h-8 text-teal-600" />
          <h4 className="font-extrabold text-slate-800 text-base">Chuẩn Tiền Tệ VNĐ</h4>
          <p className="text-xs text-slate-500 font-medium">Định dạng số rõ ràng với dấu phân cách hàng nghìn chuẩn Việt Nam.</p>
        </div>

        <div className="flex flex-col items-center space-y-2">
          <Zap className="w-8 h-8 text-amber-500" />
          <h4 className="font-extrabold text-slate-800 text-base">Tốc Độ Tức Thì</h4>
          <p className="text-xs text-slate-500 font-medium">Nhập dữ liệu mới và nhận phản hồi tính toán số dư ngay trong tích tắc.</p>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="text-center space-y-6 pt-4">
        <h2 className="text-3xl font-black text-slate-900">
          Sẵn Sàng Làm Chủ Tài Chính Cá Nhân?
        </h2>
        <button
          onClick={() => setActiveTab('dashboard')}
          className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-extrabold text-base rounded-2xl shadow-xl shadow-emerald-600/25 inline-flex items-center gap-2 hover:scale-105 transition-all cursor-pointer"
        >
          <span>Khám Phá FinFlow Dashboard Ngay</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </section>

    </div>
  );
};
