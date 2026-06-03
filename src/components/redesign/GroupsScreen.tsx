'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { RedesignLayout, PageHeader, PageBody, FloatingAction } from './RedesignLayout'
import { Avatar, AvatarStack } from './Avatar'
import { BigMoney } from './BigMoney'
import { Eyebrow } from './Typography'

interface GroupListItem {
  id: string
  name: string
  currency: string
  participants: Array<{ id: string; name: string }>
  _count: { participants: number }
  createdAt: string
}

interface GroupsScreenProps {
  groups: GroupListItem[]
  onCreateGroup: () => void
}

export function GroupsScreen({ groups, onCreateGroup }: GroupsScreenProps) {
  return (
    <RedesignLayout>
      <PageHeader
        title="Groups"
        subtitle={`${groups.length} group${groups.length !== 1 ? 's' : ''}`}
      />
      <PageBody>
        {groups.length === 0 ? (
          <div style={{ textAlign: 'center', paddingBottom: 40 }}>
            <p style={{ color: 'var(--muted)', marginBottom: 24 }}>
              You haven't joined any groups yet
            </p>
            <Link
              href="/groups/create"
              className="btn btn-accent"
              style={{ textDecoration: 'none' }}
            >
              Create a group
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {groups.map((group) => (
              <Link
                key={group.id}
                href={`/groups/${group.id}`}
                style={{ textDecoration: 'none' }}
              >
                <div
                  style={{
                    padding: 16,
                    backgroundColor: 'var(--surface)',
                    borderRadius: 12,
                    cursor: 'pointer',
                    border: '1px solid var(--hair)',
                    transition: 'background-color 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--chip)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--surface)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--fg)', marginBottom: 8 }}>
                        {group.name}
                      </div>
                      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                        <AvatarStack
                          ids={group.participants.map((p) => ({
                            initials: p.name
                              .split(' ')
                              .map((word) => word[0])
                              .join('')
                              .toUpperCase(),
                          }))}
                          size={24}
                        />
                        <Eyebrow style={{ margin: 0, color: 'var(--muted)' }}>
                          {group._count.participants} people
                        </Eyebrow>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </PageBody>

      <FloatingAction
        label="Create group"
        icon="+"
        onClick={onCreateGroup}
      />
    </RedesignLayout>
  )
}