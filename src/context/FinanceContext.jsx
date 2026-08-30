import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { INITIAL_TRANSACTIONS, CATEGORIES } from '../data/mockData';
import { getWeekRange, getDaysInWeek, isDateInWeek } from '../utils/formatters';
import { addWeeks, subWeeks, parseISO, format } from 'date-fns';

const FinanceContext = createContext();

const LOCAL_STORAGE_KEY = 'finflow_transactions_v1';
const API_URL = 'http://localhost:5000/api/transactions';

export const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [isMongoConnected, setIsMongoConnected] = useState(false);

  // Active view date (determines which week is currently displayed)
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Active page view ('dashboard', 'income', 'expense', 'reports', 'landing')
  const [activeTab, setActiveTab] = useState('dashboard');

  // Sidebar states
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarCollapsed(prev => !prev);
  const toggleMobileSidebar = () => setIsMobileSidebarOpen(prev => !prev);
  const closeMobileSidebar = () => setIsMobileSidebarOpen(false);

  // Modal open state for adding transactions
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalDefaultType, setModalDefaultType] = useState('EXPENSE');

  // Reset Modal state
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const openResetModal = () => setIsResetModalOpen(true);
  const closeResetModal = () => setIsResetModalOpen(false);

  // Budget Management state & modal
  const DEFAULT_BUDGETS = useMemo(() => ({
    an_uong: 3000000,
    di_chuyen: 1500000,
    hoa_don: 4000000,
    khac_chi: 2000000,
  }), []);

  const [categoryBudgets, setCategoryBudgets] = useState(() => {
    try {
      const saved = localStorage.getItem('finflow_category_budgets_v1');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Lỗi đọc ngân sách từ LocalStorage:', e);
    }
    return DEFAULT_BUDGETS;
  });

  const [isBudgetModalOpen, setIsBudgetModalOpen] = useState(false);
  const openBudgetModal = () => setIsBudgetModalOpen(true);
  const closeBudgetModal = () => setIsBudgetModalOpen(false);

  const updateCategoryBudgets = (newBudgets) => {
    setCategoryBudgets(newBudgets);
    try {
      localStorage.setItem('finflow_category_budgets_v1', JSON.stringify(newBudgets));
      showToast('⚙️ Đã lưu cấu hình ngân sách tuần!');
    } catch (e) {
      console.error('Lỗi lưu ngân sách LocalStorage:', e);
    }
  };

  const resetCategoryBudgets = () => {
    setCategoryBudgets(DEFAULT_BUDGETS);
    try {
      localStorage.setItem('finflow_category_budgets_v1', JSON.stringify(DEFAULT_BUDGETS));
      showToast('🔄 Đã khôi phục định mức ngân sách mặc định!');
    } catch (e) {
      console.error('Lỗi reset ngân sách:', e);
    }
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Keyboard Help Modal state
  const [isKeyboardHelpOpen, setIsKeyboardHelpOpen] = useState(false);
  const openKeyboardHelp = () => setIsKeyboardHelpOpen(true);
  const closeKeyboardHelp = () => setIsKeyboardHelpOpen(false);
  const toggleKeyboardHelp = () => setIsKeyboardHelpOpen(prev => !prev);

  // Global Keyboard Shortcuts Listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      const isInputElem = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);

      // ESC: Close all active modals
      if (e.key === 'Escape') {
        setIsModalOpen(false);
        setIsResetModalOpen(false);
        setIsKeyboardHelpOpen(false);
        setIsBudgetModalOpen(false);
        return;
      }

      // Ctrl+I or Cmd+I: Add Income & Switch Tab
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'i') {
        e.preventDefault();
        setActiveTab('income');
        setModalDefaultType('INCOME');
        setIsModalOpen(true);
        return;
      }

      // Ctrl+E or Cmd+E: Add Expense & Switch Tab
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'e') {
        e.preventDefault();
        setActiveTab('expense');
        setModalDefaultType('EXPENSE');
        setIsModalOpen(true);
        return;
      }

      // If user is actively typing in an input field, do not trigger single key shortcuts
      if (isInputElem) return;

      // ? or Shift+/: Toggle Keyboard Help
      if (e.key === '?' || (e.shiftKey && e.key === '/')) {
        e.preventDefault();
        setIsKeyboardHelpOpen(prev => !prev);
        return;
      }

      // Number keys 1 - 5 for fast section switching
      if (e.key === '1') {
        setActiveTab('dashboard');
      } else if (e.key === '2') {
        setActiveTab('income');
      } else if (e.key === '3') {
        setActiveTab('expense');
      } else if (e.key === '4') {
        setActiveTab('reports');
      } else if (e.key === '5') {
        setActiveTab('landing');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Load transactions from MongoDB API or fallback to LocalStorage/Mock Data
  const fetchTransactions = async () => {
    try {
      const res = await fetch(API_URL);
      if (res.ok) {
        const data = await res.json();
        setTransactions(data);
        setIsMongoConnected(true);
        return;
      }
    } catch (e) {
      console.warn('MongoDB Backend chưa chạy hoặc lỗi kết nối. Đang sử dụng LocalStorage fallback.');
    }

    // Fallback if API fails
    setIsMongoConnected(false);
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        setTransactions(JSON.parse(saved));
        return;
      }
    } catch (e) {
      console.error('Lỗi khi đọc dữ liệu từ LocalStorage:', e);
    }
    setTransactions(INITIAL_TRANSACTIONS);
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  // Sync to LocalStorage on change if MongoDB is offline
  useEffect(() => {
    if (!isMongoConnected && transactions.length > 0) {
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(transactions));
      } catch (e) {
        console.error('Lỗi lưu LocalStorage:', e);
      }
    }
  }, [transactions, isMongoConnected]);

  // Current Week Range (Monday -> Sunday)
  const weekRange = useMemo(() => {
    return getWeekRange(selectedDate);
  }, [selectedDate]);

  // Filter transactions for the selected week
  const weekTransactions = useMemo(() => {
    return transactions.filter(tx => isDateInWeek(tx.date, weekRange.start, weekRange.end))
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [transactions, weekRange]);

  // Income items in selected week
  const incomeTransactions = useMemo(() => {
    return weekTransactions.filter(tx => tx.type === 'INCOME');
  }, [weekTransactions]);

  // Expense items in selected week
  const expenseTransactions = useMemo(() => {
    return weekTransactions.filter(tx => tx.type === 'EXPENSE');
  }, [weekTransactions]);

  // Total Income for selected week
  const totalWeekIncome = useMemo(() => {
    return incomeTransactions.reduce((sum, tx) => sum + Number(tx.amount || 0), 0);
  }, [incomeTransactions]);

  // Total Expense for selected week
  const totalWeekExpense = useMemo(() => {
    return expenseTransactions.reduce((sum, tx) => sum + Number(tx.amount || 0), 0);
  }, [expenseTransactions]);

  // Net Savings (Income - Expense)
  const netWeekSavings = totalWeekIncome - totalWeekExpense;

  // Breakdown expenses by category for selected week with Dynamic Budget & Alert Levels
  const categoryExpenses = useMemo(() => {
    const categoryMap = {
      an_uong: { ...CATEGORIES.EXPENSE.find(c => c.id === 'an_uong'), budget: categoryBudgets.an_uong || 3000000, total: 0, count: 0 },
      di_chuyen: { ...CATEGORIES.EXPENSE.find(c => c.id === 'di_chuyen'), budget: categoryBudgets.di_chuyen || 1500000, total: 0, count: 0 },
      hoa_don: { ...CATEGORIES.EXPENSE.find(c => c.id === 'hoa_don'), budget: categoryBudgets.hoa_don || 4000000, total: 0, count: 0 },
      khac_chi: { ...CATEGORIES.EXPENSE.find(c => c.id === 'khac_chi'), budget: categoryBudgets.khac_chi || 2000000, total: 0, count: 0 },
    };

    expenseTransactions.forEach(tx => {
      const catId = categoryMap[tx.category] ? tx.category : 'khac_chi';
      categoryMap[catId].total += Number(tx.amount || 0);
      categoryMap[catId].count += 1;
    });

    return Object.values(categoryMap).map(cat => {
      const budgetLimit = cat.budget || 1;
      const budgetPercent = Math.round((cat.total / budgetLimit) * 100);
      let alertLevel = 'SAFE'; // 'SAFE', 'WARNING' (75-99%), 'EXCEEDED' (>=100%)
      if (budgetPercent >= 100) {
        alertLevel = 'EXCEEDED';
      } else if (budgetPercent >= 75) {
        alertLevel = 'WARNING';
      }

      return {
        ...cat,
        percentage: totalWeekExpense > 0 ? Math.round((cat.total / totalWeekExpense) * 100) : 0,
        budgetPercent,
        alertLevel,
        overAmount: cat.total > budgetLimit ? cat.total - budgetLimit : 0,
      };
    });
  }, [expenseTransactions, totalWeekExpense, categoryBudgets]);

  // Overall Budget Alert Summary
  const budgetAlertSummary = useMemo(() => {
    const warnings = categoryExpenses.filter(c => c.alertLevel === 'WARNING');
    const exceeded = categoryExpenses.filter(c => c.alertLevel === 'EXCEEDED');

    return {
      hasAlerts: warnings.length > 0 || exceeded.length > 0,
      warnings,
      exceeded,
      warningCount: warnings.length,
      exceededCount: exceeded.length,
      totalAlerts: warnings.length + exceeded.length,
    };
  }, [categoryExpenses]);

  // Recharts cashflow data by day of the week (T2 -> CN)
  const weeklyChartData = useMemo(() => {
    const days = getDaysInWeek(selectedDate);
    
    return days.map(dayObj => {
      // Find transactions on this specific day
      const dayTxs = weekTransactions.filter(tx => {
        const txDateStr = format(parseISO(tx.date), 'yyyy-MM-dd');
        return txDateStr === dayObj.dateStr;
      });

      const income = dayTxs
        .filter(t => t.type === 'INCOME')
        .reduce((sum, t) => sum + Number(t.amount || 0), 0);

      const expense = dayTxs
        .filter(t => t.type === 'EXPENSE')
        .reduce((sum, t) => sum + Number(t.amount || 0), 0);

      return {
        dateStr: dayObj.dateStr,
        day: dayObj.dayLabel,
        fullDay: dayObj.fullLabel,
        Thu: income,
        Chi: expense,
      };
    });
  }, [selectedDate, weekTransactions]);

  // Actions
  const addTransaction = async (newTx) => {
    const payload = {
      type: newTx.type || 'EXPENSE',
      category: newTx.category,
      categoryName: newTx.categoryName || 'Chi tiêu',
      amount: Number(newTx.amount),
      note: newTx.note || '',
      date: newTx.date || new Date().toISOString(),
    };

    // Check if adding this expense causes budget overflow alert
    if (payload.type === 'EXPENSE') {
      const catObj = categoryExpenses.find(c => c.id === payload.category);
      if (catObj) {
        const newTotal = catObj.total + payload.amount;
        if (newTotal >= catObj.budget && catObj.total < catObj.budget) {
          setTimeout(() => {
            showToast(`⚠️ CẢNH BÁO: Danh mục "${catObj.name}" đã vượt hạn mức định mức!`);
          }, 300);
        } else if (newTotal >= catObj.budget * 0.75 && catObj.total < catObj.budget * 0.75) {
          setTimeout(() => {
            showToast(`⚠️ CHÚ Ý: Danh mục "${catObj.name}" đã đạt 75% hạn mức tuần!`);
          }, 300);
        }
      }
    }

    if (isMongoConnected) {
      try {
        const res = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (res.ok) {
          const createdMongoTx = await res.json();
          setTransactions(prev => [createdMongoTx, ...prev]);
          return;
        }
      } catch (e) {
        console.error('Lỗi lưu vào MongoDB API:', e);
      }
    }

    // Fallback offline
    const createdTx = {
      id: `tx-${Date.now()}`,
      ...payload,
    };
    setTransactions(prev => [createdTx, ...prev]);
  };

  const deleteTransaction = async (id) => {
    if (isMongoConnected) {
      try {
        const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        if (res.ok) {
          setTransactions(prev => prev.filter(tx => (tx.id || tx._id) !== id));
          return;
        }
      } catch (e) {
        console.error('Lỗi xóa giao dịch trên MongoDB:', e);
      }
    }

    setTransactions(prev => prev.filter(tx => (tx.id || tx._id) !== id));
  };

  const resetToMockData = async () => {
    setIsResetting(true);
    try {
      if (isMongoConnected) {
        try {
          const res = await fetch(`${API_URL}/reset`, { method: 'POST' });
          if (res.ok) {
            const result = await res.json();
            setTransactions(result.data || []);
            showToast('✅ Khôi phục dữ liệu mẫu MongoDB thành công!');
            return;
          }
        } catch (e) {
          console.error('Lỗi reset MongoDB:', e);
        }
      }

      setTransactions(INITIAL_TRANSACTIONS);
      localStorage.removeItem(LOCAL_STORAGE_KEY);
      showToast('✅ Đã khôi phục dữ liệu mẫu ban đầu!');
    } finally {
      setIsResetting(false);
    }
  };

  const clearAllTransactions = async () => {
    setIsResetting(true);
    try {
      if (isMongoConnected) {
        try {
          const res = await fetch(`${API_URL}/clear`, { method: 'POST' });
          if (res.ok) {
            setTransactions([]);
            showToast('🧹 Đã xóa sạch tất cả giao dịch (Bắt đầu từ 0đ)!');
            return;
          }
        } catch (e) {
          console.error('Lỗi clear MongoDB:', e);
        }
      }

      setTransactions([]);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify([]));
      showToast('🧹 Đã xóa sạch tất cả giao dịch (Bắt đầu từ 0đ)!');
    } finally {
      setIsResetting(false);
    }
  };

  const nextWeek = () => {
    setSelectedDate(prev => addWeeks(prev, 1));
  };

  const prevWeek = () => {
    setSelectedDate(prev => subWeeks(prev, 1));
  };

  const goToThisWeek = () => {
    setSelectedDate(new Date());
  };

  const openAddModal = (type = 'EXPENSE') => {
    setModalDefaultType(type);
    setIsModalOpen(true);
  };

  const closeAddModal = () => {
    setIsModalOpen(false);
  };

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        weekTransactions,
        incomeTransactions,
        expenseTransactions,
        selectedDate,
        setSelectedDate,
        weekRange,
        totalWeekIncome,
        totalWeekExpense,
        netWeekSavings,
        categoryExpenses,
        categoryBudgets,
        updateCategoryBudgets,
        resetCategoryBudgets,
        budgetAlertSummary,
        isBudgetModalOpen,
        openBudgetModal,
        closeBudgetModal,
        weeklyChartData,
        isMongoConnected,
        activeTab,
        setActiveTab,
        isSidebarCollapsed,
        setIsSidebarCollapsed,
        toggleSidebar,
        isMobileSidebarOpen,
        setIsMobileSidebarOpen,
        toggleMobileSidebar,
        closeMobileSidebar,
        isModalOpen,
        openAddModal,
        closeAddModal,
        modalDefaultType,
        isResetModalOpen,
        openResetModal,
        closeResetModal,
        isResetting,
        isKeyboardHelpOpen,
        openKeyboardHelp,
        closeKeyboardHelp,
        toggleKeyboardHelp,
        toastMessage,
        addTransaction,
        deleteTransaction,
        resetToMockData,
        clearAllTransactions,
        nextWeek,
        prevWeek,
        goToThisWeek
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
};
