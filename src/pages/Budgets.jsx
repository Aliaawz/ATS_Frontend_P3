import React, { useState, useEffect } from 'react';
import { Target, Plus, TrendingDown, Edit2, Trash2 } from 'lucide-react';
import { formatRupiah } from '../utils/formatters';
import api from '../services/api';
import BudgetModal from '../components/modals/BudgetModal';

const Budgets = () => {
  const [budgets, setBudgets] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBudget, setSelectedBudget] = useState(null);

  const handleDelete = async (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus anggaran ini?')) {
      try {
        await api.delete(`/budgets/${id}`);
        fetchData();
      } catch (err) {
        console.error('Gagal menghapus anggaran', err);
      }
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [budgetRes, transRes] = await Promise.all([
        api.get('/budgets'),
        api.get('/transactions')
      ]);

      if (budgetRes.data.status === 'success') setBudgets(budgetRes.data.data || []);
      if (transRes.data.status === 'success') setTransactions(transRes.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getExpenseByCategory = (category, budgetMonth, budgetYear) => {
    return transactions
      .filter(t => t.type === 'expense' && t.category === category)
      .filter(t => {
        const date = new Date(t.transaction_date);
        return date.getMonth() + 1 === budgetMonth && date.getFullYear() === budgetYear;
      })
      .reduce((acc, curr) => acc + curr.amount, 0);
  };

  if (loading) return <div className="text-center py-20 text-text-secondary animate-pulse">Loading data anggaran...</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Anggaran Bulanan</h2>
          <p className="text-sm text-text-secondary mt-1">Kelola batas pengeluaran kategori bulan ini</p>
        </div>
        <button 
          onClick={() => { setSelectedBudget(null); setIsModalOpen(true); }}
          className="btn-primary flex items-center shadow-[0_0_15px_rgba(182,255,0,0.2)]"
        >
          <Plus className="w-5 h-5 mr-2" />
          Anggaran Baru
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {budgets.length === 0 && (
          <div className="col-span-full text-center py-10 text-text-secondary">
            Belum ada anggaran yang diatur.
          </div>
        )}
        {budgets.map((budget) => {
          const used = getExpenseByCategory(budget.category, budget.month, budget.year);
          const progress = Math.min(100, Math.round((used / budget.amount) * 100));
          const isOverBudget = used > budget.amount;

          return (
            <div key={budget.id} className="card-premium p-6 relative group overflow-hidden">
              <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => { setSelectedBudget(budget); setIsModalOpen(true); }}
                  className="text-text-secondary hover:text-white transition-colors p-1"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => handleDelete(budget.id)}
                  className="text-text-secondary hover:text-expense transition-colors p-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 bg-accent/20 border border-accent/40">
                <Target className="w-6 h-6 text-accent" />
              </div>

              <h3 className="text-lg font-bold text-white mb-2">{budget.category}</h3>
              
              <div className="flex justify-between items-end mb-4">
                <div>
                  <p className="text-xs text-text-secondary mb-1">Terpakai</p>
                  <p className={`text-xl font-bold ${isOverBudget ? 'text-expense' : 'text-white'}`}>{formatRupiah(used)}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-text-secondary mb-1">Batas Anggaran</p>
                  <p className="text-sm font-medium text-text-secondary">{formatRupiah(budget.amount)}</p>
                </div>
              </div>

              <div className="space-y-2 mb-6">
                <div className="flex justify-between text-xs font-medium">
                  <span className={isOverBudget ? 'text-expense' : 'text-white'}>{progress}%</span>
                  <span className="text-text-secondary">Sisa: {isOverBudget ? 'Rp0' : formatRupiah(budget.amount - used)}</span>
                </div>
                <div className="w-full bg-border-soft rounded-full h-2 overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-1000 ease-out"
                    style={{ 
                      width: `${progress}%`, 
                      backgroundColor: isOverBudget ? '#EF4444' : '#B6FF00', 
                      boxShadow: isOverBudget ? '0 0 10px rgba(239, 68, 68, 0.8)' : '0 0 10px rgba(182, 255, 0, 0.8)'
                    }}
                  ></div>
                </div>
              </div>

              <div className="flex justify-between items-center text-xs text-text-secondary pt-4 border-t border-border-soft">
                <div className="flex items-center">
                  <TrendingDown className="w-4 h-4 mr-1.5 opacity-70" />
                  <span>Periode: {budget.month}/{budget.year}</span>
                </div>
                {isOverBudget && (
                  <span className="text-expense font-medium bg-expense/10 px-2 py-1 rounded-md">Over Budget!</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <BudgetModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        budget={selectedBudget}
        onSuccess={fetchData}
      />
    </div>
  );
};

export default Budgets;
