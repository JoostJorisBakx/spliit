'use client'
import { ActiveUserBalance } from '@/app/groups/[groupId]/expenses/active-user-balance'
import { getGroupExpenses } from '@/lib/api'
import { Currency } from '@/lib/currency'
import { cn, formatCurrency, formatDateOnly } from '@/lib/utils'
import { useLocale } from 'next-intl'
import { useRouter } from 'next/navigation'

type Expense = Awaited<ReturnType<typeof getGroupExpenses>>[number]

type Props = {
  expense: Expense
  currency: Currency
  groupId: string
  participantCount: number
}

function PayerInitials({ name }: { name: string }) {
  const initials = name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
  return (
    <div
      className="participant-avatar flex-shrink-0"
      style={{ width: 34, height: 34, fontSize: 12 }}
    >
      {initials}
    </div>
  )
}

export function ExpenseCard({
  expense,
  currency,
  groupId,
  participantCount,
}: Props) {
  const router = useRouter()
  const locale = useLocale()

  return (
    <div
      key={expense.id}
      className={cn(
        'flex cursor-pointer items-start gap-3 py-4 transition-opacity active:opacity-55',
        expense.isReimbursement && 'italic',
      )}
      onClick={() => {
        router.push(`/groups/${groupId}/expenses/${expense.id}/edit`)
      }}
    >
      <PayerInitials name={expense.paidBy.name} />
      <div className="flex-1 min-w-0">
        <div
          className={cn(
            'text-base font-semibold leading-snug tracking-tight text-foreground',
            expense.isReimbursement && 'italic',
          )}
        >
          {expense.title}
        </div>
        <div className="eyebrow mt-1">
          {expense.category?.name ?? 'Other'} · {expense.paidBy.name} paid
        </div>
        <div className="eyebrow mt-1">
          <ActiveUserBalance {...{ groupId, currency, expense }} />
        </div>
      </div>
      <div className="text-right flex-shrink-0">
        <div
          className={cn(
            'tabular-nums whitespace-nowrap text-base font-bold tracking-tight',
            expense.isReimbursement && 'italic',
          )}
        >
          {formatCurrency(currency, expense.amount, locale)}
        </div>
        <div className="eyebrow mt-1">
          {formatDateOnly(expense.expenseDate, locale, { dateStyle: 'medium' })}
        </div>
      </div>
    </div>
  )
}
