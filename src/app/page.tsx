import { Button } from '@/components/ui/button'
import { ArrowRight, Github } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Link from 'next/link'

export default function HomePage() {
  const t = useTranslations()
  return (
    <main className="flex min-h-[calc(100svh-3.5rem)] flex-col justify-center px-4 py-14 sm:px-8">
      <section className="surface-in mx-auto flex w-full max-w-5xl flex-col gap-16">
        {/* hero */}
        <div className="flex max-w-3xl flex-col gap-8">
          <div className="eyebrow">Private shared expenses · jorisbakx.nl</div>
          <h1 className="font-display text-6xl font-extrabold leading-[0.92] tracking-tight text-foreground sm:text-7xl md:text-8xl">
            Split the bill,<br />keep the friends.
          </h1>
          <p className="max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
            Track dinners, trips, and household costs without accounts or ads.
            Share a group link — everyone can add expenses, see balances, and settle up.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="font-bold tracking-tight">
              <Link href="/groups">
                {t('Homepage.button.groups')}
                <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="font-bold tracking-tight">
              <Link href="/groups/create">
                + Create a group
              </Link>
            </Button>
            <Button asChild size="lg" variant="ghost" className="text-muted-foreground">
              <Link href="https://github.com/spliit-app/spliit">
                <Github className="mr-2 size-4" />
                {t('Homepage.button.github')}
              </Link>
            </Button>
          </div>
        </div>

        {/* numbered features */}
        <div className="grid gap-0 border-t sm:grid-cols-3">
          {[
            { n: '01', title: 'Track expenses', body: 'Add receipts, reimbursements, dates, and categories to a shared ledger.' },
            { n: '02', title: 'Share privately', body: 'One link, no accounts. Everyone can view and add without signing up.' },
            { n: '03', title: 'Settle up', body: 'See balances at a glance and get the minimal reimbursement path.' },
          ].map(({ n, title, body }) => (
            <div key={n} className="flex flex-col gap-3 border-b sm:border-b-0 sm:border-r last:border-r-0 py-6 sm:px-6 first:pl-0">
              <div className="eyebrow text-primary">{n}</div>
              <h2 className="font-display text-lg font-bold tracking-tight text-foreground">{title}</h2>
              <p className="text-sm leading-6 text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
