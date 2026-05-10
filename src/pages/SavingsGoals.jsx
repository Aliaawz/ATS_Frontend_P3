import React, { useState } from 'react';
import { Target, Plus, CheckCircle, TrendingUp, MoreVertical } from 'lucide-react';
import { formatRupiah, formatDate } from '../utils/formatters';

const SavingsGoals = () => {
  // Mock Data
  const [goals] = useState([
    {
      id: 1,
      title: 'Dana Darurat',
      target: 50000000,
      current: 25000000,
      deadline: '2026-12-31',
      color: '#3B82F6'
    },
    {
      id: 2,
      title: 'Liburan ke Jepang',
      target: 20000000,
      current: 5000000,
      deadline: '2027-05-15',
      color: '#B6FF00'
    },
    {
      id: 3,
      title: 'DP Rumah',
      target: 150000000,
      current: 120000000,
      deadline: '2027-01-01',
      color: '#8B5CF6'
    }
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Target Tabungan</h2>
          <p className="text-sm text-text-secondary mt-1">Kelola dan pantau tujuan finansial Anda</p>
        </div>
        <button className="btn-primary flex items-center shadow-[0_0_15px_rgba(182,255,0,0.2)]">
          <Plus className="w-5 h-5 mr-2" />
          Target Baru
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {goals.map((goal) => {
          const progress = Math.min(100, Math.round((goal.current / goal.target) * 100));
          return (
            <div key={goal.id} className="card-premium p-6 relative group overflow-hidden">
              <div className="absolute top-4 right-4 cursor-pointer text-text-secondary hover:text-white transition-colors">
                <MoreVertical className="w-5 h-5" />
              </div>
              
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6" style={{ backgroundColor: `${goal.color}20`, border: `1px solid ${goal.color}40` }}>
                <Target className="w-6 h-6" style={{ color: goal.color }} />
              </div>

              <h3 className="text-lg font-bold text-white mb-2">{goal.title}</h3>
              
              <div className="flex justify-between items-end mb-4">
                <div>
                  <p className="text-xs text-text-secondary mb-1">Terkumpul</p>
                  <p className="text-xl font-bold text-white">{formatRupiah(goal.current)}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-text-secondary mb-1">Target</p>
                  <p className="text-sm font-medium text-text-secondary">{formatRupiah(goal.target)}</p>
                </div>
              </div>

              <div className="space-y-2 mb-6">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-white">{progress}%</span>
                  <span className="text-text-secondary">Sisa: {formatRupiah(goal.target - goal.current)}</span>
                </div>
                <div className="w-full bg-border-soft rounded-full h-2 overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${progress}%`, backgroundColor: goal.color, boxShadow: `0 0 10px ${goal.color}80` }}
                  ></div>
                </div>
              </div>

              <div className="flex justify-between items-center text-xs text-text-secondary pt-4 border-t border-border-soft">
                <div className="flex items-center">
                  <CheckCircle className="w-4 h-4 mr-1.5 opacity-70" />
                  <span>Deadline: {formatDate(goal.deadline)}</span>
                </div>
                {progress >= 100 && (
                  <span className="text-accent font-medium bg-accent/10 px-2 py-1 rounded-md">Tercapai!</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SavingsGoals;
