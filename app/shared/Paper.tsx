import React from 'react'

interface PaperProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode
  className?: string
}

const Paper = ({ children, className = '', ...rest }: PaperProps) => (
  <div
    className={`bg-white border border-black/[0.12] p-4 md:p-6 rounded-xl ${className}`}
    {...rest}
  >
    {children}
  </div>
)

export default Paper
