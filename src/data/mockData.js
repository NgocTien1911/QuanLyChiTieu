import { subDays, format, startOfWeek, addDays } from 'date-fns';

const now = new Date();
const currentMonday = startOfWeek(now, { weekStartsOn: 1 });

// Helper to construct date strings relative to current Monday
const getRelDate = (dayOffsetFromMonday) => {
  return format(addDays(currentMonday, dayOffsetFromMonday), "yyyy-MM-dd'T'HH:mm:ss");
};

export const CATEGORIES = {
  INCOME: [
    { id: 'luong', name: 'Lương cố định', icon: 'Wallet', color: '#10b981' },
    { id: 'freelance', name: 'Thù lao Freelance', icon: 'Laptop', color: '#3b82f6' },
    { id: 'thuong', name: 'Thưởng & Hoa hồng', icon: 'Award', color: '#f59e0b' },
    { id: 'thudong', name: 'Thu nhập thụ động', icon: 'TrendingUp', color: '#8b5cf6' },
    { id: 'khac_thu', name: 'Thu nhập khác', icon: 'PlusCircle', color: '#06b6d4' },
  ],
  EXPENSE: [
    { id: 'an_uong', name: 'Ăn uống', icon: 'Utensils', color: '#f43f5e', budget: 3000000 },
    { id: 'di_chuyen', name: 'Di chuyển', icon: 'Car', color: '#06b6d4', budget: 1500000 },
    { id: 'hoa_don', name: 'Hóa đơn & Tiện ích', icon: 'FileText', color: '#eab308', budget: 4000000 },
    { id: 'khac_chi', name: 'Khác (Chi tiêu tự do)', icon: 'ShoppingBag', color: '#a855f7', budget: 2000000 },
  ]
};

export const INITIAL_TRANSACTIONS = [
  // --- TUẦN HIỆN TẠI ---
  // Thu nhập tuần này
  {
    id: 'tx-curr-in-1',
    type: 'INCOME',
    category: 'luong',
    categoryName: 'Lương cố định',
    amount: 18500000,
    note: 'Lương hàng tháng Công ty TechVision',
    date: getRelDate(0), // Thứ 2
  },
  {
    id: 'tx-curr-in-2',
    type: 'INCOME',
    category: 'freelance',
    categoryName: 'Thù lao Freelance',
    amount: 4200000,
    note: 'Thanh toán thiết kế UI/UX App Mobile',
    date: getRelDate(2), // Thứ 4
  },
  {
    id: 'tx-curr-in-3',
    type: 'INCOME',
    category: 'thuong',
    categoryName: 'Thưởng & Hoa hồng',
    amount: 1500000,
    note: 'Thưởng dự án đạt mốc KPI Q3',
    date: getRelDate(4), // Thứ 6
  },
  // Chi tiêu tuần này
  {
    id: 'tx-curr-ex-1',
    type: 'EXPENSE',
    category: 'hoa_don',
    categoryName: 'Hóa đơn & Tiện ích',
    amount: 1850000,
    note: 'Tiền điện & nước tháng 8 (EVN)',
    date: getRelDate(0), // Thứ 2
  },
  {
    id: 'tx-curr-ex-2',
    type: 'EXPENSE',
    category: 'an_uong',
    categoryName: 'Ăn uống',
    amount: 320000,
    note: 'Ăn trưa đồng nghiệp & cà phê Highlands',
    date: getRelDate(0),
  },
  {
    id: 'tx-curr-ex-3',
    type: 'EXPENSE',
    category: 'di_chuyen',
    categoryName: 'Di chuyển',
    amount: 500000,
    note: 'Đổ xăng ô tô & nạp thẻ VETC',
    date: getRelDate(1), // Thứ 3
  },
  {
    id: 'tx-curr-ex-4',
    type: 'EXPENSE',
    category: 'an_uong',
    categoryName: 'Ăn uống',
    amount: 450000,
    note: 'Ăn tối nhà hàng đồ Nướng',
    date: getRelDate(1),
  },
  {
    id: 'tx-curr-ex-5',
    type: 'EXPENSE',
    category: 'khac_chi',
    categoryName: 'Khác (Chi tiêu tự do)',
    amount: 890000,
    note: 'Mua sách kỹ năng & tai nghe mới',
    date: getRelDate(2), // Thứ 4
  },
  {
    id: 'tx-curr-ex-6',
    type: 'EXPENSE',
    category: 'an_uong',
    categoryName: 'Ăn uống',
    amount: 280000,
    note: 'Cơm văn phòng & trà sữa Phúc Long',
    date: getRelDate(3), // Thứ 5
  },
  {
    id: 'tx-curr-ex-7',
    type: 'EXPENSE',
    category: 'hoa_don',
    categoryName: 'Hóa đơn & Tiện ích',
    amount: 350000,
    note: 'Cước Internet cáp quang Viettel',
    date: getRelDate(4), // Thứ 6
  },
  {
    id: 'tx-curr-ex-8',
    type: 'EXPENSE',
    category: 'an_uong',
    categoryName: 'Ăn uống',
    amount: 680000,
    note: 'Tiệc họp mặt cuối tuần bạn đại học',
    date: getRelDate(5), // Thứ 7
  },

  // --- TUẦN TRƯỚC (Minus 7 days) ---
  {
    id: 'tx-last-in-1',
    type: 'INCOME',
    category: 'freelance',
    categoryName: 'Thù lao Freelance',
    amount: 5500000,
    note: 'Dự án tư vấn backend Node.js',
    date: getRelDate(-7), // Thứ 2 tuần trước
  },
  {
    id: 'tx-last-in-2',
    type: 'INCOME',
    category: 'thudong',
    categoryName: 'Thu nhập thụ động',
    amount: 1200000,
    note: 'Lãi tiền gửi tiết kiệm ngân hàng',
    date: getRelDate(-4), // Thứ 5 tuần trước
  },
  {
    id: 'tx-last-ex-1',
    type: 'EXPENSE',
    category: 'an_uong',
    categoryName: 'Ăn uống',
    amount: 1650000,
    note: 'Đi chợ siêu thị WinMart cả tuần',
    date: getRelDate(-7),
  },
  {
    id: 'tx-last-ex-2',
    type: 'EXPENSE',
    category: 'di_chuyen',
    categoryName: 'Di chuyển',
    amount: 350000,
    note: 'Book GrabCar đi gặp đối tác',
    date: getRelDate(-5),
  },
  {
    id: 'tx-last-ex-3',
    type: 'EXPENSE',
    category: 'khac_chi',
    categoryName: 'Khác (Chi tiêu tự do)',
    amount: 1200000,
    note: 'Mua quà sinh nhật bạn thân',
    date: getRelDate(-3),
  },

  // --- 2 TUẦN TRƯỚC (Minus 14 days) ---
  {
    id: 'tx-prev2-in-1',
    type: 'INCOME',
    category: 'luong',
    categoryName: 'Lương cố định',
    amount: 18500000,
    note: 'Lương tạm ứng đợt 1',
    date: getRelDate(-14),
  },
  {
    id: 'tx-prev2-ex-1',
    type: 'EXPENSE',
    category: 'hoa_don',
    categoryName: 'Hóa đơn & Tiện ích',
    amount: 2500000,
    note: 'Tiền thuê nhà chung cư',
    date: getRelDate(-14),
  },
  {
    id: 'tx-prev2-ex-2',
    type: 'EXPENSE',
    category: 'an_uong',
    categoryName: 'Ăn uống',
    amount: 980000,
    note: 'Ăn buffet hải sản gia đình',
    date: getRelDate(-11),
  }
];
