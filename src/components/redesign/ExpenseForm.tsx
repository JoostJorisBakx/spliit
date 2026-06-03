'use client'

import { useState } from 'react'
import { RedesignLayout, PageHeader, PageBody } from './RedesignLayout'
import { Avatar } from './Avatar'
import { Eyebrow } from './Typography'

interface Participant {
  id: string
  name: string
}

interface ExpenseFormProps {
  groupId: string
  participants: Participant[]
  categories: Array<{ id: string; name: string }>
  yourParticipantId: string
  onBack: () => void
  onSubmit: (data: {
    title: string
    amount: number
    date: string
    category: string
    paidBy: string
    splitMode: 'equal' | 'custom'
    paidFor: Array<{ participantId: string; shares: number }>
  }) => void
}

export function ExpenseForm({
  groupId,
  participants,
  categories,
  yourParticipantId,
  onBack,
  onSubmit,
}: ExpenseFormProps) {
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [category, setCategory] = useState(categories[0]?.id || '')
  const [paidBy, setPaidBy] = useState(yourParticipantId)
  const [splitMode, setSplitMode] = useState<'equal' | 'custom'>('equal')
  const [customShares, setCustomShares] = useState<Record<string, number>>({})

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const paidFor = participants.map((p) => ({
      participantId: p.id,
      shares: splitMode === 'equal' ? 1 : customShares[p.id] || 0,
    }))

    onSubmit({
      title,
      amount: Math.round(parseFloat(amount) * 100),
      date,
      category,
      paidBy,
      splitMode,
      paidFor,
    })
  }

  return (
    <RedesignLayout>
      <PageHeader title="Add expense" onBack={onBack} />
      <PageBody withGradient={false}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div>
            <label style={{ display: 'block', marginBottom: 8, fontSize: 12, fontWeight: 600, color: 'var(--muted)' }}>
              Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Dinner"
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: 8,
                border: '1px solid var(--hair)',
                backgroundColor: 'var(--surface)',
                color: 'var(--fg)',
                fontSize: 14,
                boxSizing: 'border-box',
              }}
              required
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: 8, fontSize: 12, fontWeight: 600, color: 'var(--muted)' }}>
              Amount
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              step="0.01"
              min="0"
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: 8,
                border: '1px solid var(--hair)',
                backgroundColor: 'var(--surface)',
                color: 'var(--fg)',
                fontSize: 14,
                boxSizing: 'border-box',
              }}
              required
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: 8, fontSize: 12, fontWeight: 600, color: 'var(--muted)' }}>
              Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: 8,
                border: '1px solid var(--hair)',
                backgroundColor: 'var(--surface)',
                color: 'var(--fg)',
                fontSize: 14,
                boxSizing: 'border-box',
              }}
              required
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: 8, fontSize: 12, fontWeight: 600, color: 'var(--muted)' }}>
              Paid by
            </label>
            <select
              value={paidBy}
              onChange={(e) => setPaidBy(e.target.value)}
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: 8,
                border: '1px solid var(--hair)',
                backgroundColor: 'var(--surface)',
                color: 'var(--fg)',
                fontSize: 14,
                boxSizing: 'border-box',
              }}
            >
              {participants.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: 12, fontSize: 12, fontWeight: 600, color: 'var(--muted)' }}>
              Split
            </label>
            <div style={{ display: 'flex', gap: 12 }}>
              {(['equal', 'custom'] as const).map((mode) => (
                <label
                  key={mode}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    cursor: 'pointer',
                    padding: 8,
                    borderRadius: 8,
                    backgroundColor: splitMode === mode ? 'var(--chip)' : 'transparent',
                  }}
                >
                  <input
                    type="radio"
                    name="splitMode"
                    value={mode}
                    checked={splitMode === mode}
                    onChange={(e) => setSplitMode(e.target.value as 'equal' | 'custom')}
                    style={{ cursor: 'pointer' }}
                  />
                  <span style={{ fontSize: 14 }}>
                    {mode.charAt(0).toUpperCase() + mode.slice(1)}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {splitMode === 'equal' && (
            <div style={{ padding: 12, backgroundColor: 'var(--chip)', borderRadius: 8, fontSize: 13, color: 'var(--fg)' }}>
              Split equally among {participants.length} people
            </div>
          )}

          {splitMode === 'custom' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <Eyebrow style={{ margin: 0 }}>Custom shares</Eyebrow>
              {participants.map((p) => (
                <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <Avatar
                    initials={p.name
                      .split(' ')
                      .map((word) => word[0])
                      .join('')
                      .toUpperCase()}
                    isYou={p.id === yourParticipantId}
                    size={32}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--fg)' }}>
                      {p.name}
                    </div>
                  </div>
                  <input
                    type="number"
                    value={customShares[p.id] || 0}
                    onChange={(e) => {
                      setCustomShares({
                        ...customShares,
                        [p.id]: parseFloat(e.target.value) || 0,
                      })
                    }}
                    placeholder="0"
                    min="0"
                    step="0.01"
                    style={{
                      width: 80,
                      padding: 8,
                      borderRadius: 6,
                      border: '1px solid var(--hair)',
                      backgroundColor: 'var(--surface)',
                      color: 'var(--fg)',
                      fontSize: 14,
                      textAlign: 'right',
                      boxSizing: 'border-box',
                    }}
                  />
                </div>
              ))}
            </div>
          )}

          <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
            <button
              type="button"
              onClick={onBack}
              className="btn btn-block"
              style={{ textDecoration: 'none' }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-accent btn-block"
              style={{ textDecoration: 'none' }}
            >
              Add expense
            </button>
          </div>
        </form>
      </PageBody>
    </RedesignLayout>
  )
}