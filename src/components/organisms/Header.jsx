import React from 'react';
import { useLocation } from 'react-router-dom';
import { Bell } from 'lucide-react';

const Header = ({ title }) => {
  return (
    <header className="h-24 flex items-center justify-between px-10 z-10">
      <div>
        <h2 className="text-2xl font-bold text-white tracking-tight">
          {title}
        </h2>
        <p className="text-sm text-text-secondary mt-1">Kelola keuangan Anda dengan mudah</p>
      </div>
      
      <div className="flex items-center space-x-6">
        <button className="relative p-2.5 rounded-full bg-bg-card border border-border-soft text-text-secondary hover:text-white transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full shadow-[0_0_8px_rgba(182,255,0,0.8)]"></span>
        </button>
        <div className="flex items-center space-x-4 pl-6 border-l border-border-soft">
          <div className="text-right">
            <p className="text-sm font-semibold text-white">Nur alia</p>
            <p className="text-xs text-text-secondary">Premium User</p>
          </div>
          <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-accent to-saving p-0.5">
            <div className="w-full h-full rounded-full bg-bg-card flex items-center justify-center border-2 border-transparent">
              <span className="font-bold text-sm">NA</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
