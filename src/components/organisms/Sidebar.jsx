import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Receipt, BarChart3, Wallet, Target, LogOut } from 'lucide-react';

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Transaksi', href: '/transactions', icon: Receipt },
  { name: 'Kategori', href: '/categories', icon: Wallet },
  { name: 'Anggaran', href: '/budgets', icon: Target },
  { name: 'Laporan', href: '/statistics', icon: BarChart3 },
];

const Sidebar = () => {
  const location = useLocation();

  return (
    <aside className="w-72 bg-sidebar border-r border-border-soft flex-shrink-0 flex flex-col transition-all">
      <div className="h-24 flex items-center px-8">
        <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center mr-4 shadow-[0_0_15px_rgba(182,255,0,0.3)]">
          <Wallet className="w-6 h-6 text-black" />
        </div>
        <h1 className="text-2xl font-bold tracking-wide text-white">Fin<span className="text-accent">Track</span></h1>
      </div>
      
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        <p className="px-4 text-xs font-semibold text-text-secondary uppercase tracking-wider mb-4">Menu Utama</p>
        {navigation.map((item) => {
          const isActive = location.pathname === item.href || (item.href !== '/' && item.href !== '#' && location.pathname.startsWith(item.href));
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              to={item.href}
              className={`flex items-center px-4 py-3.5 rounded-2xl transition-all duration-200 group ${
                isActive
                  ? 'bg-bg-card border border-border-soft text-accent shadow-lg'
                  : 'text-text-secondary hover:text-white hover:bg-bg-card/50'
              }`}
            >
              <Icon className={`w-5 h-5 mr-4 ${isActive ? 'text-accent' : 'text-text-secondary group-hover:text-accent'}`} />
              <span className="font-medium">{item.name}</span>
              {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_8px_rgba(182,255,0,0.8)]"></div>}
            </Link>
          );
        })}
      </nav>

      <div className="p-6 border-t border-border-soft">
        <button className="flex items-center w-full px-4 py-3 text-text-secondary hover:text-expense transition-colors rounded-2xl hover:bg-expense/10">
          <LogOut className="w-5 h-5 mr-4" />
          <span className="font-medium">Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
