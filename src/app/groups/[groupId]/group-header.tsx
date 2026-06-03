'use client'

import { GroupTabs } from '@/app/groups/[groupId]/group-tabs'
import { ShareButton } from '@/app/groups/[groupId]/share-button'
import { Skeleton } from '@/components/ui/skeleton'
import Link from 'next/link'
import { useCurrentGroup } from './current-group-context'

export const GroupHeader = () => {
  const { isLoading, groupId, group } = useCurrentGroup()

  return (
    <div className="surface-in flex flex-col gap-5 pb-0">
      <div className="flex flex-col gap-2">
        <div className="eyebrow">SHARED LEDGER</div>
        <h1 className="font-display text-4xl font-extrabold leading-none tracking-tight text-foreground sm:text-5xl">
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

      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <GroupTabs groupId={groupId} />
        {group && <ShareButton group={group} />}
      </div>
    </div>
  )
}
