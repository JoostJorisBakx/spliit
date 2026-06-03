'use client'

import { GroupTabs } from '@/app/groups/[groupId]/group-tabs'
import { ShareButton } from '@/app/groups/[groupId]/share-button'
import { Skeleton } from '@/components/ui/skeleton'
import { useActiveUser } from '@/lib/hooks'
import { formatCurrency, getCurrencyFromGroup } from '@/lib/utils'
import { trpc } from '@/trpc/client'
import { useLocale } from 'next-intl'
import Link from 'next/link'
import { useCurrentGroup } from './current-group-context'

function BigBalance({ amount, positive }: { amount: number; positive: boolean }) {
  const locale = useLocale()
  const { group } = useCurrentGroup()
  if (!group) return null
  const currency = getCurrencyFromGroup(group)
  const abs = Math.abs(amount)
  // format without symbol, then split whole/decimal
  const formatted = formatCurrency(currency, abs, locale)
  // extract symbol + numeric parts for editorial sizing
  const symbol = currency.symbol ?? currency.symbol_native ?? '€'
  const numericStr = formatted.replace(symbol, '').trim()
  const dotIdx = numericStr.lastIndexOf('.')
  const commaIdx = numericStr.lastIndexOf(',')
  const sepIdx = Math.max(dotIdx, commaIdx)
  const whole = sepIdx > 0 ? numericStr.slice(0, sepIdx) : numericStr
  const frac = sepIdx > 0 ? numericStr.slice(sepIdx) : ''
  const color = positive ? 'hsl(var(--primary))' : 'hsl(var(--foreground))'
  const size = 'clamp(28px, 9vw, 44px)'

  return (
    <span
      className="font-display font-extrabold tabular-nums leading-none tracking-tight inline-flex items-start"
      style={{ fontSize: size, color, lineHeight: 0.92 }}
    >
      <span style={{ fontSize: 'calc(clamp(28px,9vw,44px) * 0.5)', fontWeight: 700, marginTop: 'calc(clamp(28px,9vw,44px) * 0.06)', marginRight: 1, letterSpacing: 0 }}>
        {symbol}
      </span>
      <span>{whole}</span>
      {frac && (
        <span style={{ fontSize: 'calc(clamp(28px,9vw,44px) * 0.42)', fontWeight: 700, marginTop: 'calc(clamp(28px,9vw,44px) * 0.08)', marginLeft: 1, color: 'var(--eyebrow-color)' }}>
          {frac}
        </span>
      )}
    </span>
  )
}

function BalanceSummary({ groupId }: { groupId: string }) {
  const { group } = useCurrentGroup()
  const activeUserId = useActiveUser(groupId)
  const { data } = trpc.groups.balances.list.useQuery({ groupId })

  if (!data || !group || !activeUserId || activeUserId === 'None') return null

  const myBalance = data.balances[activeUserId]?.total ?? 0
  const owedToMe = data.reimbursements.filter((r) => r.to === activeUserId).length
  const iOwe = data.reimbursements.filter((r) => r.from === activeUserId).length

  return (
    <div className="flex items-end justify-between py-3">
      <div className="min-w-0 mr-4">
        <div className="eyebrow mb-2">{myBalance >= 0 ? 'You are owed' : 'You owe'}</div>
        <BigBalance amount={myBalance} positive={myBalance >= 0} />
      </div>
      <div className="text-right pb-1 flex-shrink-0">
        <div className="font-display font-extrabold tabular-nums text-sm leading-none">{owedToMe} ↘</div>
        <div className="eyebrow mt-1">owe you</div>
        <div className="font-display font-extrabold tabular-nums text-sm leading-none mt-3">{iOwe} ↗</div>
        <div className="eyebrow mt-1">you pay</div>
      </div>
    </div>
  )
}

export const GroupHeader = () => {
  const { isLoading, groupId, group } = useCurrentGroup()

  return (
    <div className="surface-in flex flex-col gap-4 pb-0">
      <div className="flex flex-col gap-1.5">
        <div className="eyebrow">
          SHARED LEDGER
          {group && (
            <>
              {' · '}{group.participants.length} PEOPLE
              {' · '}{getCurrencyFromGroup(group).code || group.currency}
            </>
          )}
        </div>
        <h1 className="font-display text-[2.5rem] font-extrabold leading-none tracking-tight text-foreground sm:text-5xl">
          <Link
            href={`/groups/${groupId}`}
            className="transition-colors hover:text-primary"
          >
            {isLoading ? (
              <Skeleton className="mt-1.5 mb-1.5 h-8 w-48" />
            ) : (
              <span className="flex">{group.name}</span>
            )}
          </Link>
        </h1>
      </div>

      <BalanceSummary groupId={groupId} />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <GroupTabs groupId={groupId} />
        {group && <div className="flex-shrink-0"><ShareButton group={group} /></div>}
      </div>
    </div>
  )
}
