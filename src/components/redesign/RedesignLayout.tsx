'use client'

import { ReactNode, CSSProperties } from 'react'
import { useRedesignTheme } from './RedesignProvider'

const PAD_TOP = 52
const PAD_BOT = 26
const GUT = 22

interface RedesignLayoutProps {
  children: ReactNode
}

export function RedesignLayout({ children }: RedesignLayoutProps) {
  const { themeVars } = useRedesignTheme()

  return (
    <div
      style={{
        ...(themeVars as CSSProperties),
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: "'Schibsted Grotesk', system-ui, sans-serif",
      }}
    >
      {children}
    </div>
  )
}

interface PageHeaderProps {
  title: string
  subtitle?: string
  onBack?: () => void
  rightAction?: ReactNode
}

export function PageHeader({
  title,
  subtitle,
  onBack,
  rightAction,
}: PageHeaderProps) {
  return (
    <div style={{ padding: `${PAD_TOP}px ${GUT}px 0` }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 22,
        }}
      >
        {onBack && (
          <button
            onClick={onBack}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 7,
              background: 'none',
              border: 0,
              padding: 0,
              cursor: 'pointer',
              color: 'var(--fg)',
            }}
          >
            <svg width="7" height="12" viewBox="0 0 7 12">
              <path
                d="M6 1L1 6l5 5"
                stroke="currentColor"
                strokeWidth="1.6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="eyebrow" style={{ color: 'var(--fg)' }}>
              Back
            </span>
          </button>
        )}
        {rightAction && <div>{rightAction}</div>}
      </div>

      {subtitle && (
        <div className="eyebrow" style={{ marginBottom: 10 }}>
          {subtitle}
        </div>
      )}
      <div className="display" style={{ fontSize: 44, marginBottom: 22 }}>
        {title}
      </div>
    </div>
  )
}

interface PageBodyProps {
  children: ReactNode
  withGradient?: boolean
}

export function PageBody({ children, withGradient = true }: PageBodyProps) {
  return (
    <>
      <div className="scroll" style={{ padding: `0 ${GUT}px` }}>
        {children}
        <div style={{ height: 96 }}></div>
      </div>

      {withGradient && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            padding: `14px ${GUT}px ${PAD_BOT}px`,
            background: 'linear-gradient(to top, var(--bg) 62%, transparent)',
            pointerEvents: 'none',
          }}
        />
      )}
    </>
  )
}

interface FloatingActionProps {
  onClick: () => void
  label: string
  icon?: string
}

export function FloatingAction({
  onClick,
  label,
  icon = '+',
}: FloatingActionProps) {
  const GUT = 22
  const PAD_BOT = 26
  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        padding: `14px ${GUT}px ${PAD_BOT}px`,
        background: 'linear-gradient(to top, var(--bg) 62%, transparent)',
      }}
    >
      <button className="btn btn-accent btn-block" onClick={onClick}>
        <span style={{ fontSize: 22, marginTop: -2 }}>{icon}</span>
        {label}
      </button>
    </div>
  )
}