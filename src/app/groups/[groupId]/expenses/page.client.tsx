'use client'

import { ActiveUserModal } from '@/app/groups/[groupId]/expenses/active-user-modal'
import { CreateFromReceiptButton } from '@/app/groups/[groupId]/expenses/create-from-receipt-button'
import { ExpenseList } from '@/app/groups/[groupId]/expenses/expense-list'
import ExportButton from '@/app/groups/[groupId]/export-button'
import { Metadata } from 'next'
import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { useCurrentGroup } from '../current-group-context'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Expenses',
}

export default function GroupExpensesPageClient({
  enableReceiptExtract,
}: {
  enableReceiptExtract: boolean
}) {
  const t = useTranslations('Expenses')
  const { groupId } = useCurrentGroup()

  return (
    <>
      <div className="flex flex-col gap-4 pb-28">
        <div className="flex items-center justify-end gap-2 pt-1">
          <ExportButton groupId={groupId} />
          {enableReceiptExtract && <CreateFromReceiptButton />}
        </div>
        <ExpenseList />
      </div>

      {/* floating add button */}
      <div
        className="fixed bottom-0 left-0 right-0 z-20 px-4 pt-4 bg-gradient-to-t from-background via-background/90 to-transparent pointer-events-none"
        style={{ paddingBottom: 'max(1.5rem, env(safe-area-inset-bottom))' }}
      >
        <div className="mx-auto max-w-2xl pointer-events-auto">
          <Link
            href={`/groups/${groupId}/expenses/create`}
            className="flex items-center justify-center gap-2 w-full py-4 bg-primary text-primary-foreground font-display font-extrabold text-base tracking-tight hover:bg-primary/90 active:opacity-80 transition-colors"
            style={{ borderRadius: 0 }}
          >
            <span className="text-xl leading-none mt-[-2px]">+</span>
            {t('create')}
          </Link>
        </div>
      </div>

      <ActiveUserModal groupId={groupId} />
    </>
  )
}
