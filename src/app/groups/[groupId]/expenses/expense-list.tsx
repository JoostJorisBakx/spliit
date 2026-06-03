'use client'
import { ExpenseCard } from '@/app/groups/[groupId]/expenses/expense-card'
import { getGroupExpensesAction } from '@/app/groups/[groupId]/expenses/expense-list-fetch-action'
import { Button } from '@/components/ui/button'
import { SearchBar } from '@/components/ui/search-bar'
import { Skeleton } from '@/components/ui/skeleton'
import { getCurrencyFromGroup, formatCurrency } from '@/lib/utils'
import { trpc } from '@/trpc/client'
import dayjs from 'dayjs'
import { useLocale, useTranslations } from 'next-intl'
import Link from 'next/link'
import { forwardRef, useEffect, useMemo, useState } from 'react'
import { useInView } from 'react-intersection-observer'
import { useDebounce } from 'use-debounce'
import { useCurrentGroup } from '../current-group-context'

const PAGE_SIZE = 20

type ExpensesType = NonNullable<
  Awaited<ReturnType<typeof getGroupExpensesAction>>
>

function formatDateLabel(dateStr: string): string {
  const d = dayjs(dateStr)
  const wd = d.format('ddd').toUpperCase()
  const day = d.date()
  const mo = d.format('MMM').toUpperCase()
  return `${wd} · ${day} ${mo}`
}

function getGroupedExpensesByExactDate(expenses: ExpensesType) {
  const result: { [dateKey: string]: ExpensesType } = {}
  ;[...expenses]
    .sort((a, b) =>
      new Date(b.expenseDate) > new Date(a.expenseDate) ? 1 : -1,
    )
    .forEach((e) => {
      const key = dayjs(e.expenseDate).format('YYYY-MM-DD')
      result[key] = result[key] ?? []
      result[key].push(e)
    })
  return result
}

export function ExpenseList() {
  const { groupId, group } = useCurrentGroup()
  const [searchText, setSearchText] = useState('')
  const [debouncedSearchText] = useDebounce(searchText, 300)

  const participants = group?.participants

  useEffect(() => {
    if (!participants) return

    const activeUser = localStorage.getItem('newGroup-activeUser')
    const newUser = localStorage.getItem(`${groupId}-newUser`)
    if (activeUser || newUser) {
      localStorage.removeItem('newGroup-activeUser')
      localStorage.removeItem(`${groupId}-newUser`)
      if (activeUser === 'None') {
        localStorage.setItem(`${groupId}-activeUser`, 'None')
      } else {
        const userId = participants.find(
          (p) => p.name === (activeUser || newUser),
        )?.id
        if (userId) {
          localStorage.setItem(`${groupId}-activeUser`, userId)
        }
      }
    }
  }, [groupId, participants])

  return (
    <>
      <SearchBar onValueChange={(value) => setSearchText(value)} />
      <ExpenseListForSearch
        groupId={groupId}
        searchText={debouncedSearchText}
      />
    </>
  )
}

const ExpenseListForSearch = ({
  groupId,
  searchText,
}: {
  groupId: string
  searchText: string
}) => {
  const utils = trpc.useUtils()
  const { group } = useCurrentGroup()

  useEffect(() => {
    // Until we use tRPC more widely and can invalidate the cache on expense
    // update, it's easier and safer to invalidate the cache on page load.
    utils.groups.expenses.invalidate()
  }, [utils])

  const t = useTranslations('Expenses')
  const { ref: loadingRef, inView } = useInView()

  const {
    data,
    isLoading: expensesAreLoading,
    fetchNextPage,
  } = trpc.groups.expenses.list.useInfiniteQuery(
    { groupId, limit: PAGE_SIZE, filter: searchText },
    { getNextPageParam: ({ nextCursor }) => nextCursor },
  )
  const expenses = data?.pages.flatMap((page) => page.expenses)
  const hasMore = data?.pages.at(-1)?.hasMore ?? false

  const isLoading = expensesAreLoading || !expenses || !group

  useEffect(() => {
    if (inView && hasMore && !isLoading) fetchNextPage()
  }, [fetchNextPage, hasMore, inView, isLoading])

  const locale = useLocale()
  const currency = group ? getCurrencyFromGroup(group) : undefined

  const groupedExpensesByDate = useMemo(
    () => (expenses ? getGroupedExpensesByExactDate(expenses) : {}),
    [expenses],
  )

  if (isLoading) return <ExpensesLoading />

  if (expenses.length === 0)
    return (
      <p className="px-6 py-6 text-sm text-muted-foreground">
        {t('noExpenses')}{' '}
        <Button variant="link" asChild className="-m-4">
          <Link href={`/groups/${groupId}/expenses/create`}>
            {t('createFirst')}
          </Link>
        </Button>
      </p>
    )

  return (
    <>
      {Object.entries(groupedExpensesByDate).map(([dateKey, groupExpenses]) => {
        const subtotal = groupExpenses.reduce((s, e) => s + e.amount, 0)
        return (
          <div key={dateKey}>
            <div className="sticky top-14 z-10 bg-background/95 backdrop-blur flex items-baseline justify-between" style={{ paddingTop: 18, paddingBottom: 4 }}>
              <span className="eyebrow">{formatDateLabel(dateKey)}</span>
              {currency && (
                <span className="eyebrow tabular-nums">
                  {formatCurrency(currency, subtotal, locale)}
                </span>
              )}
            </div>
            {groupExpenses.map((expense, idx) => (
              <div key={expense.id}>
                <ExpenseCard
                  expense={expense}
                  currency={getCurrencyFromGroup(group)}
                  groupId={groupId}
                  participantCount={group.participants.length}
                />
                {idx < groupExpenses.length - 1 && <div className="hairline" />}
              </div>
            ))}
          </div>
        )
      })}
      {hasMore && <ExpensesLoading ref={loadingRef} />}
    </>
  )
}

const ExpensesLoading = forwardRef<HTMLDivElement>((_, ref) => {
  return (
    <div ref={ref} className="flex flex-col gap-2">
      <Skeleton className="mx-4 mb-2 mt-1 h-3 w-32 rounded-full sm:mx-6" />
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="flex items-start justify-between gap-2 px-2 py-4 text-sm sm:px-6"
        >
          <div className="flex-0 pl-2 pr-1">
            <Skeleton className="h-4 w-4 rounded-full" />
          </div>
          <div className="flex-1 flex flex-col gap-2">
            <Skeleton className="h-4 w-16 rounded-full" />
            <Skeleton className="h-4 w-32 rounded-full" />
          </div>
          <div className="flex-0 flex flex-col gap-2 items-end mr-2 sm:mr-12">
            <Skeleton className="h-4 w-16 rounded-full" />
            <Skeleton className="h-4 w-20 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  )
})
ExpensesLoading.displayName = 'ExpensesLoading'
