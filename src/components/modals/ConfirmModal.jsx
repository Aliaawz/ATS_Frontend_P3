import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

const ConfirmModal = ({ isOpen, onClose, onConfirm, title, message, isLoading }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="card-premium w-full max-w-sm p-6 relative animate-in fade-in zoom-in duration-200">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-text-secondary hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
        
        <div className="flex flex-col items-center text-center mt-2">
          <div className="w-16 h-16 rounded-full bg-expense/10 flex items-center justify-center mb-4 border border-expense/20">
            <AlertTriangle className="w-8 h-8 text-expense" />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">{title}</h2>
          <p className="text-text-secondary text-sm mb-6">{message}</p>
          
          <div className="flex space-x-3 w-full">
            <button 
              onClick={onClose}
              disabled={isLoading}
              className="flex-1 py-3 bg-bg-main border border-border-soft rounded-xl text-white hover:bg-bg-card transition-colors disabled:opacity-50"
            >
              Batal
            </button>
            <button 
              onClick={onConfirm}
              disabled={isLoading}
              className="flex-1 py-3 bg-expense text-white rounded-xl hover:bg-red-600 transition-colors shadow-[0_0_15px_rgba(239,68,68,0.4)] disabled:opacity-50 font-medium"
            >
              {isLoading ? 'Menghapus...' : 'Hapus'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
