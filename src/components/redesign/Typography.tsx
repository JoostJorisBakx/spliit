import { CSSProperties, ReactNode } from 'react'

interface EyebrowProps {
  children: ReactNode
  style?: CSSProperties
}

export function Eyebrow({ children, style }: EyebrowProps) {
  return (
    <div className="eyebrow" style={style}>
      {children}
    </div>
  )
}

interface HeadingProps {
  children: ReactNode
  style?: CSSProperties
  className?: string
}

export function Display({ children, style, className }: HeadingProps) {
  return (
    <div className={`display ${className || ''}`} style={style}>
      {children}
    </div>
  )
}