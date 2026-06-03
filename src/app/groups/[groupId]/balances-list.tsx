import { Balances } from '@/lib/balances'
import { Currency } from '@/lib/currency'
import { cn, formatCurrency } from '@/lib/utils'
import { Participant } from '@prisma/client'
import { useLocale } from 'next-intl'

type Props = {
  balances: Balances
  participants: Participant[]
  currency: Currency
}

function ParticipantAvatar({ name }: { name: string }) {
  const initials = name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
  return (
    <div
      className="participant-avatar flex-shrink-0"
      style={{ width: 30, height: 30, fontSize: 11 }}
    >
      {initials}
    </div>
  )
}

export function BalancesList({ balances, participants, currency }: Props) {
  const locale = useLocale()
  const maxBalance = Math.max(
    1,
    ...Object.values(balances).map((b) => Math.abs(b.total)),
  )

  return (
    <div>
      {participants.map((participant) => {
        const balance = balances[participant.id]?.total ?? 0
        const isPositive = balance >= 0
        const pct = (Math.abs(balance) / maxBalance) * 50
        return (
          <div key={participant.id} className="py-3">
            <div className="flex items-center gap-3 mb-2">
              <ParticipantAvatar name={participant.name} />
              <div className="flex-1 text-base font-semibold tracking-tight">
                {participant.name}
              </div>
              <div
                className={cn(
                  'tabular-nums text-base font-bold tracking-tight',
                  isPositive ? 'text-primary' : 'text-foreground',
                )}
              >
                {balance >= 0 ? '+' : '−'}
                {formatCurrency(currency, Math.abs(balance), locale)}
              </div>
            </div>
            {/* centered-zero balance bar */}
            <div
              className="relative h-1 ml-[42px]"
              style={{ background: 'var(--chip)' }}
            >
              <div
                className="absolute top-0 bottom-0 w-px"
                style={{ left: '50%', background: 'var(--hair)' }}
              />
              {balance !== 0 && (
                <div
                  className="absolute top-0 bottom-0"
                  style={{
                    width: pct + '%',
                    [isPositive ? 'left' : 'right']: '50%',
                    background: isPositive
                      ? 'hsl(var(--primary))'
                      : 'hsl(var(--foreground))',
                  }}
                />
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
