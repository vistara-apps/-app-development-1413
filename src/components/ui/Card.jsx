import React from 'react'

const variants = {
  default: 'bg-surface border border-gray-200',
  profile: 'bg-surface border border-gray-200 hover:shadow-card transition-shadow',
  event: 'bg-surface border border-gray-200 hover:border-primary transition-colors'
}

export default function Card({ 
  children, 
  variant = 'default', 
  className = '',
  ...props 
}) {
  return (
    <div
      className={`
        rounded-lg shadow-card p-6
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  )
}