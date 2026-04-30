import React from 'react'

interface MaxWidthProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

const MaxWidth = ({ children, className = '', ...rest }: MaxWidthProps) => (
  <div className={`max-w-screen-xl mx-auto px-4 xl:p-0 ${className}`} {...rest}>
    {children}
  </div>
)

export default MaxWidth
