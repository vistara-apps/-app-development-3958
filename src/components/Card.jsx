import React from 'react'

export function Card({ children, variant = 'elevated', className = '', ...props }) {
  const baseClasses = 'rounded-lg bg-surface border border-border'
  
  const variants = {
    elevated: 'shadow-card',
    simple: '',
  }
  
  return (
    <div className={`${baseClasses} ${variants[variant]} ${className}`} {...props}>
      {children}
    </div>
  )
}