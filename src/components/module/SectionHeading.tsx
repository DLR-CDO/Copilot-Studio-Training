import type { ReactNode } from 'react'

/** The heading every module section shares. */
export function SectionHeading({ children }: { children: ReactNode }) {
  return <h2 className="mb-4 font-display text-2xl font-bold leading-tight">{children}</h2>
}
