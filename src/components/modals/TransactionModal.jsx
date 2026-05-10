import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import api from '../../services/api';

const TransactionModal = ({ isOpen, onClose, transaction, onSuccess }) => {
  const getLocalDatetime = (dateInput) => {
    const d = dateInput ? new Date(dateInput) : new Date();
    d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
    return d.toISOString().slice(0, 16);
  };

  const [formData, setFormData] = useState({
    title: '',
    type: 'expense',
    category: '',
    amount: '',
    description: '',
    transaction_date: getLocalDatetime(),
    status: 'aktif'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [budgets, setBudgets] = useState([]);

  useEffect(() => {
    fetchBudgets();
  }, []);

  const fetchBudgets = async () => {
    try {
      const response = await api.get('/budgets');
      if (response.data.status === 'success') {
        setBudgets(response.data.data || []);
      }
    } catch (err) {
      console.error('Failed to fetch budgets', err);
    }
  };

  useEffect(() => {
    if (transaction) {
      setFormData({
        title: transaction.title,
        type: transaction.type,
        category: transaction.category,
        amount: transaction.amount,
        description: transaction.description || '',
        transaction_date: getLocalDatetime(transaction.transaction_date),
        status: transaction.status
      });
    } else {
      setFormData({
        title: '',
        type: 'expense',
        category: '',
        amount: '',
        description: '',
        transaction_date: getLocalDatetime(),
        status: 'aktif'
      });
    }
  }, [transaction, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      const payload = {
        ...formData,
        amount: parseFloat(formData.amount),
        transaction_date: new Date(formData.transaction_date).toISOString()
      };

      if (transaction) {
        await api.put(`/transactions/${transaction.id}`, payload);
      } else {
        await api.post('/transactions', payload);
      }
      onSuccess();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Terjadi kesalahan');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="card-premium w-full max-w-md p-6 relative animate-in fade-in zoom-in duration-200">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-text-secondary hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
        
        <h2 className="text-xl font-bold text-white mb-6">
          {transaction ? 'Edit Transaksi' : 'Tambah Transaksi'}
        </h2>

        {error && (
          <div className="mb-4 p-3 bg-expense/10 border border-expense/20 text-expense rounded-xl text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">Tipe Transaksi</label>
            <div className="flex gap-4">
              <label className="flex-1 cursor-pointer relative">
                <input type="radio" name="type" value="expense" checked={formData.type === 'expense'} onChange={handleChange} className="peer sr-only" />
                <div className="p-3 text-center rounded-xl bg-bg-main border border-border-soft peer-checked:border-expense peer-checked:bg-expense/10 peer-checked:text-expense text-text-secondary transition-all">
                  Pengeluaran
                </div>
              </label>
              <label className="flex-1 cursor-pointer relative">
                <input type="radio" name="type" value="income" checked={formData.type === 'income'} onChange={handleChange} className="peer sr-only" />
                <div className="p-3 text-center rounded-xl bg-bg-main border border-border-soft peer-checked:border-income peer-checked:bg-income/10 peer-checked:text-income text-text-secondary transition-all">
                  Pemasukan
                </div>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">Judul Transaksi</label>
            <input 
              required
              type="text" 
              name="title" 
              value={formData.title} 
              onChange={handleChange}
              className="w-full px-4 py-2.5 bg-bg-main border border-border-soft rounded-xl text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
              placeholder="Contoh: Beli Kopi"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">Kategori</label>
              <select 
                required
                name="category" 
                value={formData.category} 
                onChange={handleChange}
                className="w-full px-4 py-2.5 bg-bg-main border border-border-soft rounded-xl text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all appearance-none cursor-pointer"
              >
                <option value="" disabled>Pilih Kategori</option>
                {formData.type === 'expense' ? (
                  <>
                    <option value="Food & Beverage">Food & Beverage</option>
                    <option value="Transportation">Transportation</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Bills & Utilities">Bills & Utilities</option>
                    <option value="Investment">Investment</option>
                    {/* Tambahkan kategori dari budget jika tidak ada di atas */}
                    {budgets
                      .filter(b => !['Food & Beverage', 'Transportation', 'Entertainment', 'Bills & Utilities', 'Investment'].includes(b.category))
                      .map(b => (
                        <option key={b.category} value={b.category}>{b.category}</option>
                      ))
                    }
                    <option value="Lainnya">Lainnya (Pengeluaran)</option>
                  </>
                ) : (
                  <>
                    <option value="Salary">Salary</option>
                    <option value="Bonus">Bonus</option>
                    <option value="Lainnya">Lainnya (Pemasukan)</option>
                  </>
                )}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1">Tanggal</label>
              <input 
                required
                type="datetime-local" 
                name="transaction_date" 
                value={formData.transaction_date} 
                onChange={handleChange}
                className="w-full px-4 py-2.5 bg-bg-main border border-border-soft rounded-xl text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">Jumlah (Rp)</label>
            <input 
              required
              type="number" 
              name="amount" 
              min="0"
              value={formData.amount} 
              onChange={handleChange}
              className="w-full px-4 py-2.5 bg-bg-main border border-border-soft rounded-xl text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
              placeholder="0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">Catatan</label>
            <textarea 
              name="description" 
              value={formData.description} 
              onChange={handleChange}
              rows="3"
              className="w-full px-4 py-2.5 bg-bg-main border border-border-soft rounded-xl text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all"
              placeholder="Catatan tambahan..."
            ></textarea>
          </div>

          <div className="pt-2">
            <button 
              type="submit" 
              disabled={loading}
              className="w-full btn-primary py-3 disabled:opacity-50"
            >
              {loading ? 'Menyimpan...' : 'Simpan Transaksi'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TransactionModal;
