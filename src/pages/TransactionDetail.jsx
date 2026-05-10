import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { formatRupiah, formatDate } from '../utils/formatters';
import { ArrowLeft, Edit, Trash2 } from 'lucide-react';

const TransactionDetail = () => {
  const { id } = useParams();
  const [transaction, setTransaction] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/transactions/${id}`);
        if (response.data.status === 'success') {
          setTransaction(response.data.data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id]);

  if (loading) return <div className="text-center py-20 text-text-secondary animate-pulse">Loading detail...</div>;
  if (!transaction) return <div className="text-center py-20 text-expense">Transaksi tidak ditemukan</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <Link to="/transactions" className="inline-flex items-center text-text-secondary hover:text-accent transition-colors font-medium">
          <ArrowLeft className="w-5 h-5 mr-2" />
          Kembali ke Transaksi
        </Link>
        <div className="flex space-x-3">
          <button className="flex items-center px-4 py-2 bg-bg-card border border-border-soft rounded-xl text-white hover:border-accent hover:text-accent transition-colors shadow-lg">
            <Edit className="w-4 h-4 mr-2" />
            Edit
          </button>
          <button className="flex items-center px-4 py-2 bg-expense/10 border border-expense/20 rounded-xl text-expense hover:bg-expense/20 transition-colors shadow-lg">
            <Trash2 className="w-4 h-4 mr-2" />
            Hapus
          </button>
        </div>
      </div>

      <div className="card-premium overflow-hidden">
        <div className="p-8 border-b border-border-soft flex justify-between items-start">
          <div>
            <h2 className="text-3xl font-bold text-white tracking-tight">{transaction.title}</h2>
            <p className="text-text-secondary mt-2 font-mono text-sm opacity-70">ID: {transaction.id}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-text-secondary mb-1">Jumlah</p>
            <p className={`text-4xl font-bold tracking-tight ${transaction.type === 'income' ? 'text-income' : 'text-expense'}`}>
              {transaction.type === 'income' ? '+' : '-'}{formatRupiah(transaction.amount)}
            </p>
          </div>
        </div>
        
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-8">
            <div>
              <h4 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">Informasi Umum</h4>
              <div className="glass-panel p-5 rounded-2xl space-y-4">
                <div className="flex justify-between items-center border-b border-border-soft pb-4">
                  <span className="text-text-secondary">Tipe</span>
                  <span className={`px-3 py-1 text-xs font-bold rounded-lg border ${transaction.type === 'income' ? 'bg-income/10 text-income border-income/20' : 'bg-expense/10 text-expense border-expense/20'}`}>
                    {transaction.type === 'income' ? 'PEMASUKAN' : 'PENGELUARAN'}
                  </span>
                </div>
                <div className="flex justify-between items-center border-b border-border-soft pb-4">
                  <span className="text-text-secondary">Kategori</span>
                  <span className="px-3 py-1 text-xs font-medium rounded-lg bg-bg-main border border-border-soft text-white">
                    {transaction.category}
                  </span>
                </div>
                <div className="flex justify-between items-center border-b border-border-soft pb-4">
                  <span className="text-text-secondary">Tanggal</span>
                  <span className="text-white font-medium">{formatDate(transaction.transaction_date)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-text-secondary">Status</span>
                  <div className="flex items-center">
                    <span className={`inline-block w-2 h-2 rounded-full mr-2 ${transaction.status === 'aktif' ? 'bg-accent shadow-[0_0_8px_rgba(182,255,0,0.6)]' : 'bg-text-secondary'}`}></span>
                    <span className="text-white font-medium capitalize">{transaction.status}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="space-y-8">
            <div>
              <h4 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">Catatan Transaksi</h4>
              <div className="glass-panel p-5 rounded-2xl min-h-[160px]">
                {transaction.description ? (
                  <p className="text-white leading-relaxed">{transaction.description}</p>
                ) : (
                  <p className="text-text-secondary italic">Tidak ada catatan untuk transaksi ini.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionDetail;
