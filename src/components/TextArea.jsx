import React, { forwardRef } from 'react'

export const TextArea = forwardRef(({ 
  variant = 'resizable',
  showCounter = false,
  maxLength,
  value = '',
  className = '',
  ...props 
}, ref) => {
  const baseClasses = 'w-full p-3 text-text bg-surface border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors'
  
  const variants = {
    resizable: 'resize-y min-h-[120px]',
    withCounter: 'resize-none',
  }
  
  return (
    <div className="space-y-2">
      <textarea
        ref={ref}
        value={value}
        className={`${baseClasses} ${variants[variant]} ${className}`}
        {...props}
      />
      {showCounter && maxLength && (
        <div className="flex justify-end">
          <span className="caption">
            {value.length}/{maxLength}
          </span>
        </div>
      )}
    </div>
  )
})

TextArea.displayName = 'TextArea'