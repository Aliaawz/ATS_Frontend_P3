import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { formatRupiah } from '../utils/formatters';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Statistics = () => {
  const [transactions, setTransactions] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [transRes, budgetRes] = await Promise.all([
        api.get('/transactions'),
        api.get('/budgets')
      ]);
      if (transRes.data.status === 'success') {
        setTransactions(transRes.data.data || []);
      }
      if (budgetRes.data.status === 'success') {
        setBudgets(budgetRes.data.data || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center py-20 text-text-secondary animate-pulse">Loading statistics...</div>;

  const expensesByCategory = {};
  const incomeByCategory = {};

  transactions.forEach(t => {
    if (t.type === 'expense') {
      expensesByCategory[t.category] = (expensesByCategory[t.category] || 0) + t.amount;
    } else {
      incomeByCategory[t.category] = (incomeByCategory[t.category] || 0) + t.amount;
    }
  });

  const chartData = Object.keys(expensesByCategory).map(cat => ({
    name: cat,
    Pengeluaran: expensesByCategory[cat],
  })).sort((a, b) => b.Pengeluaran - a.Pengeluaran);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-bg-card border border-border-soft p-3 rounded-xl shadow-lg">
          <p className="text-white text-sm mb-2 font-medium">{label}</p>
          <p className="text-expense text-xs">
            Pengeluaran: {formatRupiah(payload[0].value)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white tracking-tight">Laporan & Statistik</h2>
      
      <div className="card-premium p-6 mb-6">
        <h3 className="text-lg font-semibold text-white mb-6">Pengeluaran Tertinggi Berdasarkan Kategori</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" horizontal={true} vertical={false} />
              <XAxis type="number" stroke="#94A3B8" tick={{ fill: '#94A3B8', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(value) => `Rp${value/1000000}M`} />
              <YAxis dataKey="name" type="category" stroke="#94A3B8" tick={{ fill: '#94A3B8', fontSize: 12 }} axisLine={false} tickLine={false} width={100} />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(31, 41, 55, 0.4)' }} />
              <Bar dataKey="Pengeluaran" fill="#EF4444" radius={[0, 4, 4, 0]} barSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card-premium p-6">
          <h3 className="text-lg font-semibold text-white mb-6 border-b border-border-soft pb-4">Perbandingan Budget vs Aktual (Bulan Ini)</h3>
          {budgets.length === 0 ? (
            <p className="text-text-secondary text-center py-4">Belum ada anggaran yang diatur</p>
          ) : (
            <div className="space-y-4">
              {budgets.filter(b => b.month === new Date().getMonth() + 1 && b.year === new Date().getFullYear()).map((budget) => {
                const used = transactions
                  .filter(t => t.type === 'expense' && t.category === budget.category)
                  .filter(t => {
                    const d = new Date(t.transaction_date);
                    return d.getMonth() + 1 === budget.month && d.getFullYear() === budget.year;
                  })
                  .reduce((acc, curr) => acc + curr.amount, 0);

                const isOver = used > budget.amount;
                return (
                  <div key={budget.id} className="flex flex-col p-4 glass-panel rounded-xl">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-white font-medium">{budget.category}</span>
                      <span className={`font-bold ${isOver ? 'text-expense' : 'text-white'}`}>{formatRupiah(used)} / {formatRupiah(budget.amount)}</span>
                    </div>
                    <div className="w-full bg-border-soft rounded-full h-1.5">
                      <div className={`h-1.5 rounded-full ${isOver ? 'bg-expense' : 'bg-saving'}`} style={{ width: `${Math.min(100, Math.round((used/budget.amount)*100))}%` }}></div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="card-premium p-6">
          <h3 className="text-lg font-semibold text-white mb-6 border-b border-border-soft pb-4">Status Anggaran</h3>
          {budgets.length === 0 ? (
            <p className="text-text-secondary text-center py-4">Belum ada anggaran yang diatur</p>
          ) : (
            <div className="space-y-4">
              {budgets.filter(b => b.month === new Date().getMonth() + 1 && b.year === new Date().getFullYear()).map((budget) => {
                const used = transactions
                  .filter(t => t.type === 'expense' && t.category === budget.category)
                  .filter(t => {
                    const d = new Date(t.transaction_date);
                    return d.getMonth() + 1 === budget.month && d.getFullYear() === budget.year;
                  })
                  .reduce((acc, curr) => acc + curr.amount, 0);

                const isOver = used > budget.amount;
                
                if (!isOver) return null;

                return (
                  <div key={budget.id} className="flex justify-between items-center p-4 bg-expense/10 border border-expense/20 rounded-xl">
                    <span className="text-white font-medium">{budget.category}</span>
                    <span className="font-bold text-expense">Over Budget {formatRupiah(used - budget.amount)}</span>
                  </div>
                );
              })}
              {!budgets.some(b => {
                const used = transactions
                  .filter(t => t.type === 'expense' && t.category === b.category)
                  .filter(t => {
                    const d = new Date(t.transaction_date);
                    return d.getMonth() + 1 === b.month && d.getFullYear() === b.year;
                  })
                  .reduce((acc, curr) => acc + curr.amount, 0);
                return used > b.amount;
              }) && (
                <div className="text-center py-4">
                  <p className="text-saving font-medium">Semua pengeluaran dalam batas aman!</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Statistics;
