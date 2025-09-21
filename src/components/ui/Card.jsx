import React from 'react';

const Card = ({ 
  children, 
  variant = 'elevated', 
  className = '',
  ...props 
}) => {
  const baseClasses = 'bg-surface rounded-lg border border-border';
  
  const variants = {
    elevated: 'shadow-card',
    simple: 'shadow-none'
  };
  
  return (
    <div
      className={`${baseClasses} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;