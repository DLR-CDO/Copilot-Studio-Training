import { useEffect, useRef, useState } from 'react'
import { COURSE_URL } from '../../content/support'
import { rememberSavedLink } from '../../lib/savedLink'

/**
 * Learners arrive from Digital University and can't reopen the course from there, so the course
 * asks them to keep its address. Shown on every visit until they confirm.
 */
export function SaveLinkDialog({ onClose }: { onClose: () => void }) {
  const [status, setStatus] = useState('')
  const fieldRef = useRef<HTMLInputElement>(null)
  const doneRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    doneRef.current?.focus()
  }, [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(COURSE_URL)
      setStatus('Link copied. Paste it somewhere you will find it again.')
    } catch {
      fieldRef.current?.select()
      setStatus('The link is selected. Copy it now.')
    }
  }

  const done = () => {
    rememberSavedLink()
    onClose()
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/45 p-4 print:hidden">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="save-link-title"
        aria-describedby="save-link-body"
        className="w-full max-w-[520px] rounded-card bg-card p-6 shadow-2xl sm:p-8"
        onKeyDown={(e) => {
          if (e.key === 'Escape') onClose()
        }}
      >
        <h2 id="save-link-title" className="font-display text-2xl font-bold leading-tight">
          Save this link before you close the page
        </h2>
        <p id="save-link-body" className="mt-3 text-ink-soft">
          You won&apos;t be able to open this course from Digital University again. Bookmark this
          page or copy the link now, so you can come back and pick up where you left off.
        </p>
        <div className="mt-5 flex items-center gap-2 rounded-block border border-field bg-paper py-1 pl-3.5 pr-1">
          <input
            ref={fieldRef}
            type="text"
            readOnly
            value={COURSE_URL}
            aria-label="Course link"
            className="h-11 min-w-0 flex-1 bg-transparent text-[15px] outline-none"
          />
          <button
            type="button"
            onClick={() => void copy()}
            className="h-10 shrink-0 rounded-block border border-line bg-card px-3.5 text-[15px] font-semibold hover:border-ink"
          >
            Copy link
          </button>
        </div>
        <p className="mt-2 min-h-6 text-sm text-teal-text" role="status" aria-live="polite">
          {status}
        </p>
        <button
          ref={doneRef}
          type="button"
          onClick={done}
          className="mt-3 h-11 w-full rounded-block bg-violet font-semibold text-on-violet hover:bg-violet-text"
        >
          I&apos;ve saved it
        </button>
      </div>
    </div>
  )
}
