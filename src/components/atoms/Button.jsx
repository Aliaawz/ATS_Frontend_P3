import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseClasses = 'flex items-center justify-center font-medium transition-colors rounded-xl';
  const variants = {
    primary: 'bg-accent text-black hover:bg-accent-hover shadow-[0_0_15px_rgba(182,255,0,0.2)] px-4 py-2',
    secondary: 'bg-bg-card border border-border-soft text-white hover:border-text-secondary px-4 py-2',
    icon: 'p-2 bg-bg-main border border-border-soft rounded-lg text-text-secondary hover:text-white hover:border-text-secondary transition-colors',
    danger: 'p-2 bg-bg-main border border-border-soft rounded-lg text-text-secondary hover:text-expense hover:border-expense transition-colors'
  };

  return (
    <button 
      className={`${baseClasses} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
