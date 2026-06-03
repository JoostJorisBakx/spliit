import { PropsWithChildren, Suspense } from 'react'

export default function GroupsLayout({ children }: PropsWithChildren<{}>) {
  return (
    <Suspense>
      <main className="mx-auto flex w-full max-w-screen-md flex-1 flex-col gap-5 px-4 py-5 sm:px-6 sm:py-8">
        {children}
      </main>
    </Suspense>
  )
}
