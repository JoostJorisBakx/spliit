'use client'

import { useState } from 'react'
import { RedesignLayout, PageHeader, PageBody, FloatingAction } from './RedesignLayout'
import { Avatar } from './Avatar'
import { BigMoney } from './BigMoney'
import { Eyebrow, Display } from './Typography'

type Tab = 'expenses' | 'balances' | 'activity'

interface Expense {
  id: string
  title: string
  amount: number
  expenseDate: string
  paidBy: { id: string; name: string }
  category?: { id: string; name: string }
}

interface Participant {
  id: string
  name: string
  balance: number
}

interface Activity {
  id: string
  type: string
  description: string
  createdAt: string
  participantName: string
}

interface HomeScreenProps {
  groupId: string
  groupName: string
  groupCurrency: string
  yourBalance: number
  yourId: string
  expenses: Expense[]
  participants: Participant[]
  activities: Activity[]
  onAddExpense: () => void
}

export function HomeScreen({
  groupId,
  groupName,
  groupCurrency,
  yourBalance,
  yourId,
  expenses,
  participants,
  activities,
  onAddExpense,
}: HomeScreenProps) {
  const [activeTab, setActiveTab] = useState<Tab>('expenses')

  const balanceIsYou = yourBalance === 0
  const balanceSign = yourBalance > 0 ? 1 : -1

  return (
    <RedesignLayout>
      <PageHeader
        title={groupName}
        subtitle={
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span>You </span>
            <BigMoney
              cents={Math.abs(yourBalance)}
              size={28}
              color={yourBalance > 0 ? 'var(--accent)' : yourBalance < 0 ? '#EF4444' : 'var(--muted)'}
              currency={groupCurrency}
            />
          </div>
        }
      />
      <PageBody>
        <div style={{ marginBottom: 24 }}>
          <div style={{ display: 'flex', gap: 8, borderBottom: '1px solid var(--hair)' }}>
            {(['expenses', 'balances', 'activity'] as Tab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '12px 0',
                  marginBottom: -1,
                  borderBottom: activeTab === tab ? '2px solid var(--accent)' : 'transparent',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: activeTab === tab ? 'var(--fg)' : 'var(--muted)',
                  fontSize: 14,
                  fontWeight: activeTab === tab ? 600 : 400,
                  transition: 'color 0.2s',
                }}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {activeTab === 'expenses' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {expenses.length === 0 ? (
              <p style={{ color: 'var(--muted)', textAlign: 'center', paddingBottom: 40 }}>
                No expenses yet
              </p>
            ) : (
              expenses.map((expense) => (
                <div
                  key={expense.id}
                  style={{
                    padding: 12,
                    backgroundColor: 'var(--surface)',
                    borderRadius: 8,
                    border: '1px solid var(--hair)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--fg)', marginBottom: 4 }}>
                      {expense.title}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                      {expense.paidBy.name} • {new Date(expense.expenseDate).toLocaleDateString()}
                    </div>
                  </div>
                  <BigMoney
                    cents={expense.amount}
                    size={20}
                    color="var(--fg)"
                    currency={groupCurrency}
                  />
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'balances' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {participants.length === 0 ? (
              <p style={{ color: 'var(--muted)', textAlign: 'center', paddingBottom: 40 }}>
                No participants
              </p>
            ) : (
              participants.map((p) => {
                const isYou = p.id === yourId
                return (
                  <div
                    key={p.id}
                    style={{
                      padding: 12,
                      backgroundColor: 'var(--surface)',
                      borderRadius: 8,
                      border: '1px solid var(--hair)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <Avatar
                        initials={p.name
                          .split(' ')
                          .map((word) => word[0])
                          .join('')
                          .toUpperCase()}
                        isYou={isYou}
                      />
                      <span style={{ color: 'var(--fg)', fontSize: 14, fontWeight: 600 }}>
                        {p.name}
                        {isYou && <span style={{ color: 'var(--muted)', fontSize: 12 }}> (you)</span>}
                      </span>
                    </div>
                    <BigMoney
                      cents={p.balance}
                      size={20}
                      color={p.balance > 0 ? 'var(--accent)' : p.balance < 0 ? '#EF4444' : 'var(--muted)'}
                      currency={groupCurrency}
                    />
                  </div>
                )
              })
            )}
          </div>
        )}

        {activeTab === 'activity' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {activities.length === 0 ? (
              <p style={{ color: 'var(--muted)', textAlign: 'center', paddingBottom: 40 }}>
                No activity yet
              </p>
            ) : (
              activities.map((act) => (
                <div
                  key={act.id}
                  style={{
                    padding: 12,
                    paddingLeft: 0,
                    borderBottom: '1px solid var(--hair)',
                  }}
                >
                  <div style={{ fontSize: 13, color: 'var(--fg)', marginBottom: 2 }}>
                    {act.description}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                    {act.participantName} • {new Date(act.createdAt).toLocaleDateString()}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </PageBody>

      <FloatingAction label="Add expense" icon="+" onClick={onAddExpense} />
    </RedesignLayout>
  )
}