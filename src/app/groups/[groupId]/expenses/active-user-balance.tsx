'use client'
import { Money } from '@/components/money'
import { getBalances } from '@/lib/balances'
import { Currency } from '@/lib/currency'
import { useActiveUser } from '@/lib/hooks'
import { useTranslations } from 'next-intl'

type Props = {
  groupId: string
  currency: Currency
  expense: Parameters<typeof getBalances>[0][number]
}

export function ActiveUserBalance({ groupId, currency, expense }: Props) {
  const t = useTranslations('ExpenseCard')
  const activeUserId = useActiveUser(groupId)
  if (activeUserId === null || activeUserId === '' || activeUserId === 'None') {
    return null
  }

  const balances = getBalances([expense])
  if (!Object.hasOwn(balances, activeUserId)) return null
  const balance = balances[activeUserId]
  if (balance.paidFor === 0) return null

  if (balance.paid > 0) {
    return (
      <div className="eyebrow" style={{ color: 'hsl(var(--primary))' }}>
        {t('youPaid')}
      </div>
    )
  }

  return (
    <div className="eyebrow">
      {t('yourShare')} <Money {...{ currency, amount: balance.paidFor }} />
    </div>
  )
}
