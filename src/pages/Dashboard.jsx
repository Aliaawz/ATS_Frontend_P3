import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { formatRupiah, formatDate } from '../utils/formatters';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowDownRight, Wallet, TrendingUp, Plus, Target } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import TransactionModal from '../components/modals/TransactionModal';

const Dashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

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

  if (loading) return <div className="text-center py-20 text-text-secondary animate-pulse">Loading dashboard data...</div>;

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0);
  const balance = totalIncome - totalExpense;
  const recentTransactions = transactions.slice(0, 5);

  // Calculate last 7 days cash flow
  const last7Days = [...Array(7)].map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d;
  });

  const lineChartData = last7Days.map(date => {
    const dateStr = date.toISOString().split('T')[0];
    const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
    
    let dailyIncome = 0;
    let dailyExpense = 0;

    transactions.forEach(t => {
      // Assuming transaction_date is ISO string or similar
      const tDate = new Date(t.transaction_date).toISOString().split('T')[0];
      if (tDate === dateStr) {
        if (t.type === 'income') dailyIncome += t.amount;
        if (t.type === 'expense') dailyExpense += t.amount;
      }
    });

    return {
      name: dayName,
      income: dailyIncome,
      expense: dailyExpense
    };
  });

  const expensesByCategory = {};
  transactions.forEach(t => {
    if (t.type === 'expense') {
      expensesByCategory[t.category] = (expensesByCategory[t.category] || 0) + t.amount;
    }
  });

  const totalExp = Object.values(expensesByCategory).reduce((a, b) => a + b, 0);

  const pieChartData = Object.keys(expensesByCategory).map(key => ({
    name: key,
    value: totalExp > 0 ? Math.round((expensesByCategory[key] / totalExp) * 100) : 0,
    amount: expensesByCategory[key]
  })).sort((a, b) => b.value - a.value).slice(0, 4);

  const COLORS = ['#B6FF00', '#3B82F6', '#EF4444', '#F59E0B', '#8B5CF6', '#EC4899'];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-bg-card border border-border-soft p-3 rounded-xl shadow-lg">
          <p className="text-white text-sm mb-2 font-medium">{payload[0].name}</p>
          <p className="text-xs" style={{ color: payload[0].color }}>
            {payload[0].value}% ({formatRupiah(payload[0].payload.amount)})
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8">
      {/* Header Actions */}
      <div className="flex justify-end">
        <button 
          onClick={() => setIsModalOpen(true)}
          className="btn-primary flex items-center"
        >
          <Plus className="w-5 h-5 mr-2" />
          Tambah Transaksi
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card-premium p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Wallet className="w-16 h-16 text-white" />
          </div>
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-bg-main border border-border-soft flex items-center justify-center">
              <Wallet className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-text-secondary text-sm font-medium">Total Saldo</h3>
          </div>
          <p className="text-3xl font-bold text-white tracking-tight">{formatRupiah(balance)}</p>
          <div className="mt-4 flex items-center text-xs text-text-secondary">
            <TrendingUp className="w-4 h-4 text-accent mr-1" />
            <span className="text-accent font-medium">+12.5%</span><span className="ml-1">dari bulan lalu</span>
          </div>
        </div>

        <div className="card-premium p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <ArrowUpRight className="w-16 h-16 text-income" />
          </div>
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-income/10 border border-income/20 flex items-center justify-center">
              <ArrowUpRight className="w-6 h-6 text-income" />
            </div>
            <h3 className="text-text-secondary text-sm font-medium">Pemasukan Bulan Ini</h3>
          </div>
          <p className="text-3xl font-bold text-white tracking-tight">{formatRupiah(totalIncome)}</p>
        </div>

        <div className="card-premium p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <ArrowDownRight className="w-16 h-16 text-expense" />
          </div>
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-12 h-12 rounded-xl bg-expense/10 border border-expense/20 flex items-center justify-center">
              <ArrowDownRight className="w-6 h-6 text-expense" />
            </div>
            <h3 className="text-text-secondary text-sm font-medium">Pengeluaran Bulan Ini</h3>
          </div>
          <p className="text-3xl font-bold text-white tracking-tight">{formatRupiah(totalExpense)}</p>
        </div>

        {/* Budget Card */}
        {(() => {
          const currentMonth = new Date().getMonth() + 1;
          const currentYear = new Date().getFullYear();
          const currentBudgets = budgets.filter(b => b.month === currentMonth && b.year === currentYear);
          const totalBudget = currentBudgets.reduce((acc, curr) => acc + curr.amount, 0);
          
          const totalBudgetExpense = transactions
            .filter(t => t.type === 'expense')
            .filter(t => {
              const d = new Date(t.transaction_date);
              return d.getMonth() + 1 === currentMonth && d.getFullYear() === currentYear;
            })
            .filter(t => currentBudgets.some(b => b.category === t.category))
            .reduce((acc, curr) => acc + curr.amount, 0);

          const budgetProgress = totalBudget > 0 ? Math.min(100, Math.round((totalBudgetExpense / totalBudget) * 100)) : 0;
          const isOverBudget = totalBudgetExpense > totalBudget;

          return (
            <div className="card-premium p-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Target className="w-16 h-16 text-saving" />
              </div>
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-saving/10 border border-saving/20 flex items-center justify-center">
                  <Target className="w-6 h-6 text-saving" />
                </div>
                <h3 className="text-text-secondary text-sm font-medium">Penggunaan Anggaran</h3>
              </div>
              <p className="text-3xl font-bold text-white tracking-tight">{formatRupiah(totalBudgetExpense)}</p>
              <div className="mt-2 text-xs text-text-secondary">dari {formatRupiah(totalBudget)}</div>
              <div className="mt-4 w-full bg-border-soft rounded-full h-1.5 overflow-hidden flex justify-between items-center space-x-2">
                <div className="w-full bg-border-soft rounded-full h-1.5">
                  <div className={`h-1.5 rounded-full ${isOverBudget ? 'bg-expense shadow-[0_0_10px_rgba(239,68,68,0.5)]' : 'bg-saving shadow-[0_0_10px_rgba(182,255,0,0.5)]'}`} style={{ width: `${budgetProgress}%` }}></div>
                </div>
                <span className={`text-[10px] ${isOverBudget ? 'text-expense' : 'text-saving'}`}>{budgetProgress}%</span>
              </div>
            </div>
          );
        })()}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card-premium p-6">
          <h3 className="text-lg font-semibold text-white mb-6 flex items-center">
            Cash Flow Bulanan
            <span className="ml-3 px-2 py-1 text-xs bg-bg-main border border-border-soft rounded-lg text-text-secondary">Mei 2026</span>
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1F2937" vertical={false} />
                <XAxis dataKey="name" stroke="#94A3B8" tick={{ fill: '#94A3B8', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis stroke="#94A3B8" tick={{ fill: '#94A3B8', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(value) => `Rp${value/1000000}M`} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="income" stroke="#22C55E" strokeWidth={3} dot={{ r: 4, fill: '#22C55E', strokeWidth: 2 }} activeDot={{ r: 6, shadow: '0 0 10px #22C55E' }} />
                <Line type="monotone" dataKey="expense" stroke="#EF4444" strokeWidth={3} dot={{ r: 4, fill: '#EF4444', strokeWidth: 2 }} activeDot={{ r: 6, shadow: '0 0 10px #EF4444' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="card-premium p-6">
          <h3 className="text-lg font-semibold text-white mb-6">Kategori Pengeluaran</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {pieChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-3">
            {pieChartData.map((item, index) => (
              <div key={index} className="flex justify-between items-center text-sm">
                <div className="flex items-center">
                  <span className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                  <span className="text-text-secondary">{item.name}</span>
                </div>
                <span className="font-medium text-white">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Transactions Table */}
      <div className="card-premium overflow-hidden">
        <div className="p-6 border-b border-border-soft flex justify-between items-center">
          <h3 className="text-lg font-semibold text-white">Transaksi Terbaru</h3>
          <Link to="/transactions" className="text-accent text-sm font-medium hover:text-accent-hover transition-colors">Lihat Semua</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-bg-main/50 text-text-secondary">
              <tr>
                <th className="px-6 py-4 font-medium">Judul</th>
                <th className="px-6 py-4 font-medium">Kategori</th>
                <th className="px-6 py-4 font-medium">Tanggal</th>
                <th className="px-6 py-4 font-medium text-right">Jumlah</th>
                <th className="px-6 py-4 font-medium text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-soft">
              {recentTransactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-bg-main/30 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="font-medium text-white">{tx.title}</div>
                    <div className="text-xs text-text-secondary mt-1">{tx.description || '-'}</div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="px-3 py-1 rounded-lg bg-bg-main border border-border-soft text-text-secondary">
                      {tx.category}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-text-secondary">{formatDate(tx.transaction_date)}</td>
                  <td className={`px-6 py-5 text-right font-bold tracking-wide ${tx.type === 'income' ? 'text-income' : 'text-expense'}`}>
                    {tx.type === 'income' ? '+' : '-'}{formatRupiah(tx.amount)}
                  </td>
                  <td className="px-6 py-5 text-center">
                    <span className={`inline-block w-2 h-2 rounded-full mr-2 ${tx.status === 'aktif' ? 'bg-accent shadow-[0_0_8px_rgba(182,255,0,0.6)]' : 'bg-text-secondary'}`}></span>
                    <span className="text-xs text-text-secondary capitalize">{tx.status}</span>
                  </td>
                </tr>
              ))}
              {recentTransactions.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-6 py-10 text-center text-text-secondary">Belum ada transaksi</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <TransactionModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        transaction={null}
        onSuccess={fetchData}
      />
    </div>
  );
};

export default Dashboard;
