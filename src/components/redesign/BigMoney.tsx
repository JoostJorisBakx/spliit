import { useMemo } from 'react'

interface BigMoneyProps {
  cents: number
  size?: number
  color?: string
  currency?: string
}

export function BigMoney({
  cents,
  size = 56,
  color,
  currency = '€',
}: BigMoneyProps) {
  const { neg, whole, frac } = useMemo(() => {
    const isNeg = cents < 0
    const v = Math.abs(cents) / 100
    const formatted = v.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
    const [w, f] = formatted.split('.')
    return { neg: isNeg, whole: w, frac: f }
  }, [cents])

  return (
    <span
      className="display num"
      style={{
        fontSize: size,
        color: color || 'var(--fg)',
        display: 'inline-flex',
        alignItems: 'flex-start',
        lineHeight: 0.9,
      }}
    >
      <span
        style={{
          fontSize: size * 0.5,
          fontWeight: 700,
          marginTop: size * 0.06,
          marginRight: 1,
          letterSpacing: 0,
        }}
      >
        {neg ? '−' : ''}{currency}
      </span>
      <span>{whole}</span>
      <span
        style={{
          fontSize: size * 0.42,
          fontWeight: 700,
          marginTop: size * 0.08,
          marginLeft: 1,
          color: 'var(--muted)',
        }}
      >
        {frac}
      </span>
    </span>
  )
}