'use client'
import { useCurrentGroup } from '@/app/groups/[groupId]/current-group-context'
import { cn, formatCurrency, getCurrencyFromGroup } from '@/lib/utils'
import { trpc } from '@/trpc/client'
import { useLocale, useTranslations } from 'next-intl'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

type Props = {
  groupId: string
}

export function GroupTabs({ groupId }: Props) {
  const t = useTranslations()
  const locale = useLocale()
  const pathname = usePathname()
  const active =
    pathname.replace(/\/groups\/[^\/]+\/([^/]+).*/, '$1') || 'expenses'

  const { group } = useCurrentGroup()
  const currency = group ? getCurrencyFromGroup(group) : undefined

  const { data: stats } = trpc.groups.expenses.stats.useQuery({ groupId })

  const primaryTabs = [
    { value: 'expenses', label: t('Expenses.title') },
    { value: 'balances', label: t('Balances.title') },
    { value: 'activity', label: t('Activity.title') },
    { value: 'stats', label: t('Stats.title') },
    { value: 'information', label: t('Information.title') },
    { value: 'edit', label: t('Settings.title') },
  ]

  return (
    <div className="flex items-baseline gap-4 min-w-0 flex-1">
      {/* Scrollable tab list */}
      <div className="relative min-w-0 flex-1">
        <div className="flex gap-4 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden min-w-0">
          {primaryTabs.map(({ value, label }) => (
            <Link
              key={value}
              href={`/groups/${groupId}/${value}`}
              className={cn(
                'relative pb-3 font-display text-base sm:text-lg font-extrabold tracking-tight whitespace-nowrap transition-colors flex-shrink-0',
                active === value
                  ? 'text-foreground after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[3px] after:bg-primary after:content-[\'\']'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {label}
            </Link>
          ))}
        </div>
        {/* Right fade hint for mobile — indicates more tabs can be scrolled */}
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-background to-transparent sm:hidden" />
      </div>

      {/* Inline summary: N items · €total — desktop only */}
      {stats && stats.count > 0 && currency && (
        <div className="eyebrow tabular-nums flex-shrink-0 pb-3 hidden sm:block">
          {stats.count}&thinsp;{stats.count === 1 ? 'item' : 'items'}
          {' · '}
          {formatCurrency(currency, stats.total, locale)}
        </div>
      )}
    </div>
  )
}
