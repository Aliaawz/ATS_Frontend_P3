import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { formatRupiah, formatDate } from '../utils/formatters';
import { Link } from 'react-router-dom';
import { Search, Filter, Receipt, Plus, Trash2, Edit2 } from 'lucide-react';
import TransactionModal from '../components/modals/TransactionModal';
import ConfirmModal from '../components/modals/ConfirmModal';

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  // Modals state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [selectedTx, setSelectedTx] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const response = await api.get('/transactions');
      if (response.data.status === 'success') {
        setTransactions(response.data.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await api.delete(`/transactions/${deletingId}`);
      fetchTransactions();
      setIsConfirmOpen(false);
    } catch (err) {
      console.error(err);
    } finally {
      setIsDeleting(false);
    }
  };

  const categories = [...new Set(transactions.map(t => t.category))];

  const filteredTransactions = transactions.filter(tx => {
    const matchSearch = tx.title.toLowerCase().includes(search.toLowerCase());
    const matchCategory = categoryFilter ? tx.category === categoryFilter : true;
    return matchSearch && matchCategory;
  });

  if (loading) return <div className="text-center py-20 text-text-secondary animate-pulse">Loading transactions...</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <h2 className="text-2xl font-bold text-white tracking-tight">Semua Transaksi</h2>
        <button 
          onClick={() => { setSelectedTx(null); setIsModalOpen(true); }}
          className="btn-primary flex items-center shadow-[0_0_15px_rgba(182,255,0,0.2)]"
        >
          <Plus className="w-5 h-5 mr-2" />
          Tambah Baru
        </button>
      </div>

      <div className="card-premium p-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div className="flex gap-4 w-full md:w-auto flex-1 max-w-2xl">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary w-5 h-5" />
              <input
                type="text"
                placeholder="Cari transaksi..."
                className="w-full pl-12 pr-4 py-3 bg-bg-main border border-border-soft rounded-xl text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all placeholder-text-secondary"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="relative w-48">
              <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary w-5 h-5" />
              <select
                className="w-full pl-12 pr-8 py-3 bg-bg-main border border-border-soft rounded-xl text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all appearance-none cursor-pointer"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <option value="">Semua Kategori</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-border-soft">
          <table className="w-full text-left text-sm text-text-secondary">
            <thead className="bg-bg-main/50 text-white">
              <tr>
                <th className="px-6 py-4 font-semibold tracking-wide">ID</th>
                <th className="px-6 py-4 font-semibold tracking-wide">Judul</th>
                <th className="px-6 py-4 font-semibold tracking-wide">Tipe</th>
                <th className="px-6 py-4 font-semibold tracking-wide">Kategori</th>
                <th className="px-6 py-4 font-semibold tracking-wide text-right">Jumlah</th>
                <th className="px-6 py-4 font-semibold tracking-wide text-center">Tanggal</th>
                <th className="px-6 py-4 font-semibold tracking-wide text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-soft">
              {filteredTransactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-bg-main/30 transition-colors group">
                  <td className="px-6 py-4 font-mono text-xs opacity-50 group-hover:opacity-100 transition-opacity">
                    <Link to={`/transactions/${tx.id}`} className="hover:text-accent hover:underline">{tx.id.substring(0, 8)}</Link>
                  </td>
                  <td className="px-6 py-4 font-medium text-white">{tx.title}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 text-xs font-medium rounded-lg border ${tx.type === 'income' ? 'bg-income/10 text-income border-income/20' : 'bg-expense/10 text-expense border-expense/20'}`}>
                      {tx.type === 'income' ? 'Pemasukan' : 'Pengeluaran'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 text-xs font-medium rounded-lg bg-bg-main border border-border-soft text-text-secondary">
                      {tx.category}
                    </span>
                  </td>
                  <td className={`px-6 py-4 text-right font-bold tracking-wide ${tx.type === 'income' ? 'text-income' : 'text-expense'}`}>
                    {formatRupiah(tx.amount)}
                  </td>
                  <td className="px-6 py-4 text-center">{formatDate(tx.transaction_date)}</td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center space-x-3">
                      <button 
                        onClick={() => { setSelectedTx(tx); setIsModalOpen(true); }}
                        className="p-2 bg-bg-main border border-border-soft rounded-lg text-text-secondary hover:text-white hover:border-text-secondary transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => { setDeletingId(tx.id); setIsConfirmOpen(true); }}
                        className="p-2 bg-bg-main border border-border-soft rounded-lg text-text-secondary hover:text-expense hover:border-expense transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredTransactions.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-6 py-16 text-center">
                    <div className="flex flex-col items-center justify-center">
                      <Receipt className="w-16 h-16 text-border-soft mb-4" />
                      <p className="text-lg font-medium text-white">Tidak ada transaksi ditemukan.</p>
                      <p className="text-text-secondary mt-1">Coba sesuaikan filter atau pencarian Anda.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <TransactionModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        transaction={selectedTx}
        onSuccess={fetchTransactions}
      />

      <ConfirmModal
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleDelete}
        isLoading={isDeleting}
        title="Hapus Transaksi?"
        message="Apakah Anda yakin ingin menghapus transaksi ini? Tindakan ini tidak dapat dibatalkan."
      />
    </div>
  );
};

export default Transactions;
