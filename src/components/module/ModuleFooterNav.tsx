import { useId } from 'react'
import { Link } from 'react-router-dom'
import { MODULE_COUNT } from '../../content/types'
import { Icon } from '../ui/Icon'

interface ModuleFooterNavProps {
  moduleId: number
  canComplete: boolean
  /** Plain-English to-do items shown under the button until the module can be completed. */
  missingItems: string[]
  completed: boolean
  onMarkComplete: () => void
}

const pagerLink =
  'inline-flex min-h-11 items-center gap-2 rounded-block border border-line bg-card px-5 text-[15px] font-semibold hover:border-ink'

export function ModuleFooterNav({
  moduleId,
  canComplete,
  missingItems,
  completed,
  onMarkComplete,
}: ModuleFooterNavProps) {
  const missingId = useId()
  const showMissing = !canComplete && !completed && missingItems.length > 0

  return (
    <nav className="mt-16 border-t-2 border-ink pt-8 print:hidden" aria-label="Module navigation">
      <h2 id="finish" className="font-display text-xl font-bold">
        Finish this module
      </h2>
      {showMissing ? (
        <p id={missingId} className="mt-2 text-[15px] text-ink-soft">
          {missingItems.join(' · ')}
        </p>
      ) : null}
      <button
        type="button"
        disabled={!canComplete || completed}
        aria-describedby={showMissing ? missingId : undefined}
        onClick={onMarkComplete}
        className={`mt-4 min-h-11 rounded-block px-5 text-[15px] font-semibold ${
          completed
            ? 'bg-teal-soft text-teal-text'
            : canComplete
              ? 'bg-violet text-on-violet hover:bg-violet-text'
              : 'cursor-not-allowed bg-hover text-muted'
        }`}
      >
        {completed ? 'Module complete' : 'Mark module complete'}
      </button>

      <div className="mt-8 flex flex-wrap justify-between gap-3">
        {moduleId > 1 ? (
          <Link to={`/module/${moduleId - 1}`} className={pagerLink}>
            <Icon name="left" />
            Previous module
          </Link>
        ) : (
          <span />
        )}

        {moduleId < MODULE_COUNT ? (
          <Link to={`/module/${moduleId + 1}`} className={pagerLink}>
            Next module
            <Icon name="right" />
          </Link>
        ) : (
          <Link
            to="/assessment"
            className={
              completed
                ? 'inline-flex min-h-11 items-center gap-2 rounded-block bg-violet px-5 text-[15px] font-semibold text-on-violet hover:bg-violet-text'
                : pagerLink
            }
          >
            Take the final assessment
            <Icon name="right" />
          </Link>
        )}
      </div>
    </nav>
  )
}
