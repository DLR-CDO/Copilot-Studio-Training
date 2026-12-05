import { SectionHeading } from './SectionHeading'

interface NotesBoxProps {
  value: string
  onChange: (value: string) => void
}

export function NotesBox({ value, onChange }: NotesBoxProps) {
  return (
    <section id="notes" className="scroll-mt-24 print:break-inside-avoid">
      <SectionHeading>
        <label htmlFor="module-notes">My notes</label>
      </SectionHeading>
      <textarea
        id="module-notes"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
        placeholder="Jot down tips while you work in Copilot Studio…"
        className="block w-full rounded-block border border-field bg-card px-3.5 py-3 leading-normal placeholder:text-muted focus-visible:border-violet focus-visible:outline-offset-0 print:border-ink"
      />
    </section>
  )
}
