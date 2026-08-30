import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import { Transaction } from './models/Transaction.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/quanlychitieu';

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose
  .connect(MONGODB_URI)
  .then(() => console.log(`✅ Kết nối MongoDB thành công: ${MONGODB_URI}`))
  .catch((err) => console.error('❌ Lỗi kết nối MongoDB:', err.message));

// --- REST API ENDPOINTS ---

// 1. Lấy tất cả giao dịch
app.get('/api/transactions', async (req, res) => {
  try {
    const transactions = await Transaction.find().sort({ date: -1 });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ error: 'Không thể lấy dữ liệu giao dịch', message: error.message });
  }
});

// 2. Thêm giao dịch mới
app.post('/api/transactions', async (req, res) => {
  try {
    const { type, category, categoryName, amount, note, date } = req.body;
    
    if (!amount || amount <= 0) {
      return res.status(400).json({ error: 'Số tiền phải lớn hơn 0' });
    }

    const newTx = new Transaction({
      type: type || 'EXPENSE',
      category: category || 'khac_chi',
      categoryName: categoryName || 'Chi tiêu',
      amount: Number(amount),
      note: note || '',
      date: date ? new Date(date) : new Date(),
    });

    const savedTx = await newTx.save();
    res.status(201).json(savedTx);
  } catch (error) {
    res.status(500).json({ error: 'Lỗi khi tạo giao dịch mới', message: error.message });
  }
});

// 3. Xóa giao dịch theo ID
app.delete('/api/transactions/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Transaction.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Không tìm thấy giao dịch để xóa' });
    }
    res.json({ message: 'Đã xóa giao dịch thành công', id });
  } catch (error) {
    res.status(500).json({ error: 'Lỗi khi xóa giao dịch', message: error.message });
  }
});

// 4. Khôi phục dữ liệu mẫu ban đầu (Reset mock data)
app.post('/api/transactions/reset', async (req, res) => {
  try {
    await Transaction.deleteMany({});
    
    const now = new Date();
    // Insert initial mock transactions
    const initialItems = [
      {
        type: 'INCOME',
        category: 'luong',
        categoryName: 'Lương cố định',
        amount: 18500000,
        note: 'Lương hàng tháng Công ty TechVision',
        date: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
      },
      {
        type: 'INCOME',
        category: 'freelance',
        categoryName: 'Thù lao Freelance',
        amount: 4200000,
        note: 'Thanh toán thiết kế UI/UX App Mobile',
        date: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000),
      },
      {
        type: 'EXPENSE',
        category: 'hoa_don',
        categoryName: 'Hóa đơn & Tiện ích',
        amount: 1850000,
        note: 'Tiền điện & nước tháng 8 (EVN)',
        date: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
      },
      {
        type: 'EXPENSE',
        category: 'an_uong',
        categoryName: 'Ăn uống',
        amount: 320000,
        note: 'Ăn trưa đồng nghiệp & cà phê Highlands',
        date: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000),
      },
      {
        type: 'EXPENSE',
        category: 'di_chuyen',
        categoryName: 'Di chuyển',
        amount: 500000,
        note: 'Đổ xăng ô tô & nạp thẻ VETC',
        date: new Date(now.getTime() - 4 * 24 * 60 * 60 * 1000),
      },
      {
        type: 'EXPENSE',
        category: 'khac_chi',
        categoryName: 'Khác (Chi tiêu tự do)',
        amount: 890000,
        note: 'Mua sách kỹ năng & tai nghe mới',
        date: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000),
      },
    ];

    const inserted = await Transaction.insertMany(initialItems);
    res.json({ message: 'Khôi phục dữ liệu mẫu MongoDB thành công', count: inserted.length, data: inserted });
// 5. Xóa sạch tất cả giao dịch (Về 0đ để người dùng tự nhập)
app.post('/api/transactions/clear', async (req, res) => {
  try {
    await Transaction.deleteMany({});
    res.json({ message: 'Đã xóa sạch tất cả giao dịch', count: 0, data: [] });
  } catch (error) {
    res.status(500).json({ error: 'Lỗi khi xóa dữ liệu', message: error.message });
  }
});

// Start Express App
app.listen(PORT, () => {
  console.log(`🚀 FinFlow MongoDB Server đang chạy tại http://localhost:${PORT}`);
});
