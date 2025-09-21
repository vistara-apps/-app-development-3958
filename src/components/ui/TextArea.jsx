import React from 'react';

const TextArea = ({ 
  value,
  onChange,
  placeholder,
  variant = 'resizable',
  withCounter = false,
  maxLength,
  rows = 4,
  className = '',
  ...props 
}) => {
  const baseClasses = 'w-full p-3 border border-border rounded-lg bg-surface text-text placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-150';
  
  const variants = {
    resizable: 'resize-y min-h-[100px]',
    withCounter: 'resize-none'
  };
  
  return (
    <div className="relative">
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        maxLength={maxLength}
        className={`${baseClasses} ${variants[variant]} ${className}`}
        {...props}
      />
      {withCounter && maxLength && (
        <div className="absolute bottom-2 right-2 text-caption">
          {value?.length || 0}/{maxLength}
        </div>
      )}
    </div>
  );
};

export default TextArea;