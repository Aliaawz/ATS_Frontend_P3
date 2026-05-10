import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../organisms/Sidebar';
import Header from '../organisms/Header';

const MainLayout = () => {
  const location = useLocation();

  const getTitle = () => {
    switch (location.pathname) {
      case '/': return 'Dashboard';
      case '/transactions': return 'Transaksi';
      case '/categories': return 'Kategori';
      case '/savings': return 'Target Tabungan';
      case '/budgets': return 'Anggaran';
      case '/statistics': return 'Laporan';
      default: return 'Detail Transaksi';
    }
  };

  return (
    <div className="flex h-screen bg-bg-main font-sans text-text-main overflow-hidden">
      <Sidebar />


      <div className="flex-1 flex flex-col overflow-hidden relative">
        {/* Background glow effects */}
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-saving/5 rounded-full blur-[120px] pointer-events-none"></div>

        <Header title={getTitle()} />

        {/* Page Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto px-10 pb-10 z-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
