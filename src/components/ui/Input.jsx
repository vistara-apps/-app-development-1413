import React from 'react'

const variants = {
  default: 'border-gray-300 focus:ring-primary focus:border-primary',
  search: 'border-gray-300 focus:ring-primary focus:border-primary pl-10'
}

export default function Input({ 
  variant = 'default', 
  className = '',
  label,
  error,
  ...props 
}) {
  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-textPrimary">
          {label}
        </label>
      )}
      <input
        className={`
          block w-full px-3 py-2 border rounded-md shadow-sm
          placeholder-gray-400 text-textPrimary
          focus:outline-none focus:ring-2 focus:ring-offset-0
          disabled:bg-gray-50 disabled:cursor-not-allowed
          ${variants[variant]}
          ${error ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : ''}
          ${className}
        `}
        {...props}
      />
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  )
}