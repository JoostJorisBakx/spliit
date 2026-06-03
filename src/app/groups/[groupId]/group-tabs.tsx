'use client'
import { cn } from '@/lib/utils'
import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

type Props = {
  groupId: string
}

export function GroupTabs({ groupId }: Props) {
  const t = useTranslations()
  const pathname = usePathname()
  const active =
    pathname.replace(/\/groups\/[^\/]+\/([^/]+).*/, '$1') || 'expenses'

  const tabs = [
    { value: 'expenses', label: t('Expenses.title') },
    { value: 'balances', label: t('Balances.title') },
    { value: 'activity', label: t('Activity.title') },
    { value: 'stats', label: t('Stats.title') },
    { value: 'information', label: t('Information.title') },
    { value: 'edit', label: t('Settings.title') },
  ]

  return (
    <div className="flex gap-4 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden min-w-0">
      {tabs.map(({ value, label }) => (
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
  )
}
