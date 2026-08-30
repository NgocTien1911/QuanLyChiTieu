import mongoose from 'mongoose';

const TransactionSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['INCOME', 'EXPENSE'],
      required: true,
      default: 'EXPENSE',
    },
    category: {
      type: String,
      required: true,
    },
    categoryName: {
      type: String,
      required: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    note: {
      type: String,
      default: '',
    },
    date: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (doc, ret) => {
        ret.id = ret._id.toString();
        return ret;
      },
    },
  }
);

export const Transaction = mongoose.model('Transaction', TransactionSchema);
