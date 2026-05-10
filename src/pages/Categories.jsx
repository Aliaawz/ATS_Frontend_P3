import React, { useState } from 'react';
import { Wallet, Plus, MoreVertical, Search, Edit2, Trash2 } from 'lucide-react';

const Categories = () => {
  // Mock Data
  const [categories] = useState([
    { id: 1, name: 'Food & Beverage', type: 'expense', color: '#EF4444', txCount: 15, budget: 3000000 },
    { id: 2, name: 'Salary', type: 'income', color: '#22C55E', txCount: 2, budget: 0 },
    { id: 3, name: 'Transportation', type: 'expense', color: '#F59E0B', txCount: 8, budget: 1000000 },
    { id: 4, name: 'Entertainment', type: 'expense', color: '#8B5CF6', txCount: 4, budget: 1500000 },
    { id: 5, name: 'Bills & Utilities', type: 'expense', color: '#3B82F6', txCount: 5, budget: 2000000 },
    { id: 6, name: 'Investment', type: 'expense', color: '#10B981', txCount: 1, budget: 5000000 },
  ]);

  const [search, setSearch] = useState('');

  const filteredCategories = categories.filter(cat => 
    cat.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Kategori Transaksi</h2>
          <p className="text-sm text-text-secondary mt-1">Kelola kategori pengeluaran dan pemasukan</p>
        </div>
        <button className="btn-primary flex items-center shadow-[0_0_15px_rgba(182,255,0,0.2)]">
          <Plus className="w-5 h-5 mr-2" />
          Kategori Baru
        </button>
      </div>

      <div className="card-premium p-6">
        <div className="flex mb-8">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary w-5 h-5" />
            <input
              type="text"
              placeholder="Cari kategori..."
              className="w-full pl-12 pr-4 py-3 bg-bg-main border border-border-soft rounded-xl text-white focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all placeholder-text-secondary"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((cat) => (
            <div key={cat.id} className="glass-panel p-5 rounded-2xl flex items-start justify-between group hover:border-text-secondary/50 transition-colors">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${cat.color}20`, border: `1px solid ${cat.color}40` }}>
                  <Wallet className="w-6 h-6" style={{ color: cat.color }} />
                </div>
                <div>
                  <h3 className="font-bold text-white">{cat.name}</h3>
                  <div className="flex items-center mt-1 space-x-2">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded border ${cat.type === 'income' ? 'text-income bg-income/10 border-income/20' : 'text-expense bg-expense/10 border-expense/20'}`}>
                      {cat.type === 'income' ? 'Pemasukan' : 'Pengeluaran'}
                    </span>
                    <span className="text-xs text-text-secondary">{cat.txCount} transaksi</span>
                  </div>
                </div>
              </div>
              <div className="opacity-0 group-hover:opacity-100 transition-opacity flex space-x-2">
                <button className="text-text-secondary hover:text-white transition-colors p-1">
                  <Edit2 className="w-4 h-4" />
                </button>
                <button className="text-text-secondary hover:text-expense transition-colors p-1">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Categories;
