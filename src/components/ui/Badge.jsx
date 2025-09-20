import React from 'react'

const variants = {
  default: 'bg-gray-100 text-gray-800',
  status: {
    Scheduled: 'bg-blue-100 text-blue-800',
    Live: 'bg-green-100 text-green-800',
    Finished: 'bg-gray-100 text-gray-800',
    Active: 'bg-green-100 text-green-800',
    Expired: 'bg-red-100 text-red-800'
  }
}

export default function Badge({ 
  children, 
  variant = 'default', 
  status,
  className = '',
  ...props 
}) {
  const statusVariant = status && variants.status[status]
  const appliedVariant = statusVariant || variants[variant]
  
  return (
    <span
      className={`
        inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
        ${appliedVariant}
        ${className}
      `}
      {...props}
    >
      {children}
    </span>
  )
}