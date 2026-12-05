import { Fragment, useId, useState } from 'react'
import type { InlineToken } from '../../content/types'
import { getGlossaryTerm } from '../../content/glossary'
import { Pill } from '../ui/Pill'

const termClass = 'underline decoration-teal decoration-dotted decoration-2 underline-offset-4'

interface RichTextProps {
  tokens: InlineToken[]
  /** Render glossary terms as plain chips, for text inside a <label>, which must not hold buttons. */
  inLabel?: boolean
}

export function RichText({ tokens, inLabel = false }: RichTextProps) {
  return (
    <span>
      {tokens.map((token, i) => {
        if (token.type === 'text') {
          return <Fragment key={i}>{token.text}</Fragment>
        }
        if (token.type === 'ui') {
          return (
            <Pill key={i} variant="ui">
              {token.text}
            </Pill>
          )
        }
        if (inLabel) {
          return (
            <span key={i} className={termClass}>
              {token.text}
            </span>
          )
        }
        return <KeywordChip key={i} text={token.text} termId={token.termId} />
      })}
    </span>
  )
}

function KeywordChip({ text, termId }: { text: string; termId?: string }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const term = termId ? getGlossaryTerm(termId) : undefined

  return (
    <span className="relative inline-block">
      <button
        type="button"
        className={`${termClass} hover:text-teal-text hover:decoration-solid aria-expanded:text-teal-text aria-expanded:decoration-solid`}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        onBlur={() => setOpen(false)}
      >
        {text}
      </button>
      {open && term ? (
        <span
          id={panelId}
          role="tooltip"
          className="pointer-events-none absolute bottom-full left-0 z-20 mb-2 w-72 max-w-[80vw] rounded-block border border-line bg-card p-4 text-left text-sm font-normal leading-normal text-ink shadow-[0_12px_28px_-8px_rgb(18_22_43/0.35)]"
        >
          <span className="block font-semibold">{term.term}</span>
          <span className="mt-1 block text-ink-soft">{term.definition}</span>
        </span>
      ) : null}
    </span>
  )
}
