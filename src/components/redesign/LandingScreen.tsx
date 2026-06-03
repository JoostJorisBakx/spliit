'use client'

import Link from 'next/link'
import { Display, Eyebrow } from './Typography'
import { RedesignLayout, PageHeader, PageBody } from './RedesignLayout'

export function LandingScreen() {
  return (
    <RedesignLayout>
      <PageHeader
        title="Spliit"
        subtitle="Split expenses privately"
      />
      <PageBody>
        <div style={{ marginBottom: 32 }}>
          <p style={{ fontSize: 16, lineHeight: 1.5, color: 'var(--fg)', marginBottom: 24 }}>
            Share dinners, trips, and household costs without accounts, ads, or ceremony.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Link
              href="/groups"
              className="btn btn-accent btn-block"
              style={{ textDecoration: 'none' }}
            >
              View your groups
            </Link>
            <Link
              href="/groups/create"
              className="btn btn-block"
              style={{ textDecoration: 'none' }}
            >
              Create a group
            </Link>
          </div>
        </div>

        <div style={{ marginTop: 40, paddingTop: 24, borderTop: '1px solid var(--hair)' }}>
          <Eyebrow>Features</Eyebrow>
          <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <div style={{ fontWeight: 600, marginBottom: 4, color: 'var(--fg)' }}>
                Track expenses
              </div>
              <div style={{ fontSize: 14, color: 'var(--muted)' }}>
                Add receipts, amounts, and assign shares to participants.
              </div>
            </div>
            <div>
              <div style={{ fontWeight: 600, marginBottom: 4, color: 'var(--fg)' }}>
                Share privately
              </div>
              <div style={{ fontSize: 14, color: 'var(--muted)' }}>
                Send a group link—no accounts needed.
              </div>
            </div>
            <div>
              <div style={{ fontWeight: 600, marginBottom: 4, color: 'var(--fg)' }}>
                Settle up
              </div>
              <div style={{ fontSize: 14, color: 'var(--muted)' }}>
                See balances and plan reimbursements.
              </div>
            </div>
          </div>
        </div>
      </PageBody>
    </RedesignLayout>
  )
}