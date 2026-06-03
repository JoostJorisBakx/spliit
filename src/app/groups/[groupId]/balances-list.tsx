'use client'

import { Balances, Reimbursement } from '@/lib/balances'
import { Currency } from '@/lib/currency'
import { cn, formatCurrency } from '@/lib/utils'
import { Participant } from '@prisma/client'
import { useLocale } from 'next-intl'
import { useState } from 'react'

type Props = {
  balances: Balances
  participants: Participant[]
  currency: Currency
  reimbursements: Reimbursement[]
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

export function BalancesList({
  balances,
  participants,
  currency,
  reimbursements,
}: Props) {
  const locale = useLocale()
  const [perspectiveId, setPerspectiveId] = useState<string | null>(null)

  const perspectiveParticipant = participants.find(
    (p) => p.id === perspectiveId,
  )

  // Compute pairwise balance for each participant relative to the perspective participant.
  // Positive = they owe the perspective person; negative = perspective person owes them.
  const getPairwiseBalance = (otherId: string): number => {
    if (!perspectiveId) return 0
    let amount = 0
    for (const r of reimbursements) {
      if (r.from === otherId && r.to === perspectiveId) amount += r.amount
      if (r.from === perspectiveId && r.to === otherId) amount -= r.amount
    }
    return amount
  }

  const displayBalances: { participant: Participant; balance: number }[] =
    participants.map((p) => ({
      participant: p,
      balance: perspectiveId
        ? p.id === perspectiveId
          ? balances[p.id]?.total ?? 0
          : getPairwiseBalance(p.id)
        : (balances[p.id]?.total ?? 0),
    }))

  const maxBalance = Math.max(
    1,
    ...displayBalances.map((b) => Math.abs(b.balance)),
  )

  return (
    <div>
      {/* Perspective selector */}
      <div className="mb-4">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setPerspectiveId(null)}
            className={cn(
              'px-3 py-1 rounded-full text-sm font-medium transition-colors',
              perspectiveId === null
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80',
            )}
          >
            Overview
          </button>
          {participants.map((p) => (
            <button
              key={p.id}
              onClick={() =>
                setPerspectiveId(p.id === perspectiveId ? null : p.id)
              }
              className={cn(
                'px-3 py-1 rounded-full text-sm font-medium transition-colors',
                perspectiveId === p.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80',
              )}
            >
              {p.name}
            </button>
          ))}
        </div>
        {perspectiveParticipant && (
          <p className="text-xs text-muted-foreground mt-2">
            Showing what others owe{' '}
            <strong>{perspectiveParticipant.name}</strong>, or what{' '}
            <strong>{perspectiveParticipant.name}</strong> owes others.
          </p>
        )}
      </div>

      {displayBalances.map(({ participant, balance }) => {
        const isOwed = balance > 0
        const isOwing = balance < 0
        const isPerspective = perspectiveId === participant.id
        const pct = (Math.abs(balance) / maxBalance) * 50

        let label: string
        if (!perspectiveId) {
          label = balance >= 0 ? '+' : '−'
        } else if (isPerspective) {
          label = balance >= 0 ? '+' : '−'
        } else if (isOwed) {
          label = 'owes '
        } else if (isOwing) {
          label = 'owed '
        } else {
          label = ''
        }

        return (
          <div
            key={participant.id}
            className={cn(
              'py-3',
              isPerspective && perspectiveId && 'opacity-50',
            )}
          >
            <div className="flex items-center gap-3 mb-2">
              <ParticipantAvatar name={participant.name} />
              <div className="flex-1 text-base font-semibold tracking-tight">
                {participant.name}
              </div>
              <div
                className={cn(
                  'tabular-nums text-base font-bold tracking-tight',
                  !perspectiveId || isPerspective
                    ? balance >= 0
                      ? 'text-primary'
                      : 'text-foreground'
                    : isOwed
                      ? 'text-primary'
                      : isOwing
                        ? 'text-foreground'
                        : 'text-muted-foreground',
                )}
              >
                {perspectiveId && !isPerspective ? (
                  balance === 0 ? (
                    <span className="text-muted-foreground font-normal text-sm">
                      settled
                    </span>
                  ) : (
                    <>
                      <span className="font-normal text-sm mr-1">{label}</span>
                      {formatCurrency(currency, Math.abs(balance), locale)}
                    </>
                  )
                ) : (
                  <>
                    {balance >= 0 ? '+' : '−'}
                    {formatCurrency(currency, Math.abs(balance), locale)}
                  </>
                )}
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
                    [isOwed || (!perspectiveId && balance >= 0) ? 'left' : 'right']: '50%',
                    background:
                      isOwed || (!perspectiveId && balance >= 0)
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
