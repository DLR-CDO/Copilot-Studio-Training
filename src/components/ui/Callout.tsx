import type { ReactNode } from 'react'

interface CalloutProps {
  variant: 'why' | 'watch' | 'try' | 'info'
  title?: string
  children: ReactNode
}

/* A full tint carries the meaning; no stripe down one side. */
const styles: Record<CalloutProps['variant'], string> = {
  why: 'bg-teal-soft',
  watch: 'bg-red-soft',
  try: 'bg-sun-soft',
  info: 'border border-line bg-paper',
}

const titleStyles: Record<CalloutProps['variant'], string> = {
  why: 'text-teal-text',
  watch: 'text-red-text',
  try: 'text-ink',
  info: 'text-ink',
}

export function Callout({ variant, title, children }: CalloutProps) {
  return (
    <div className={`rounded-block px-5 py-4 sm:px-6 sm:py-5 ${styles[variant]}`}>
      {title ? (
        <p className={`mb-2 font-display text-xl font-bold ${titleStyles[variant]}`}>{title}</p>
      ) : null}
      <div>{children}</div>
    </div>
  )
}
