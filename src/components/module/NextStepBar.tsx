import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { MODULE_COUNT } from '../../content/types'
import { Icon } from '../ui/Icon'
import { stepCheckboxId } from '../../lib/moduleSections'

interface NextStepBarProps {
  moduleId: number
  stepIds: string[]
  checkedSteps: Record<string, boolean>
  tryItDone: boolean
  quizPassed: boolean
  completed: boolean
  onFinishStep: (stepId: string) => void
  onMarkComplete: () => void
}

/** True while the highlighted build step is on screen, so the bar can act on it directly. */
function useCurrentStepInView(stepId: string | undefined): boolean {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = document.querySelector('[data-current-step]')
    if (!stepId || !el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry?.isIntersecting === true),
      { rootMargin: '-15% 0px -25% 0px' },
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      setInView(false)
    }
  }, [stepId])
  return inView
}

function goTo(selector: string, focusSelector?: string) {
  const target = document.querySelector(selector)
  target?.scrollIntoView({ block: 'center', behavior: 'smooth' })
  const focusEl = focusSelector ? document.querySelector<HTMLElement>(focusSelector) : null
  focusEl?.focus({ preventScroll: true })
}

const buttonClass =
  'inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-block bg-violet px-4 text-[15px] font-semibold text-on-violet hover:bg-violet-text sm:px-5'

/** Fixed to the bottom of a module page: always names the one next thing to do. */
export function NextStepBar({
  moduleId,
  stepIds,
  checkedSteps,
  tryItDone,
  quizPassed,
  completed,
  onFinishStep,
  onMarkComplete,
}: NextStepBarProps) {
  const currentIndex = stepIds.findIndex((id) => !checkedSteps[id])
  const currentStepId = currentIndex === -1 ? undefined : stepIds[currentIndex]
  const stepInView = useCurrentStepInView(currentStepId)

  let text: string
  let action: ReactNode

  const button = (label: string, onClick: () => void) => (
    <button type="button" onClick={onClick} className={buttonClass}>
      {label}
      <Icon name="right" />
    </button>
  )

  if (currentStepId) {
    text = `Build it · step ${currentIndex + 1} of ${stepIds.length}`
    action = stepInView
      ? button('Finish this step', () => {
          onFinishStep(currentStepId)
          const next = stepIds.slice(currentIndex + 1).find((id) => !checkedSteps[id])
          requestAnimationFrame(() =>
            next
              ? goTo('[data-current-step]', `#${CSS.escape(stepCheckboxId(next))}`)
              : goTo('#try-it'),
          )
        })
      : button(`Go to step ${currentIndex + 1}`, () =>
          goTo('[data-current-step]', `#${CSS.escape(stepCheckboxId(currentStepId))}`),
        )
  } else if (!tryItDone) {
    text = 'Try it, and write what happened'
    action = button('Go to Try it', () => goTo('#try-it', '#try-it-reflection'))
  } else if (!quizPassed) {
    text = 'Pass the knowledge check'
    action = button('Go to the knowledge check', () => goTo('#quiz', '#quiz h2'))
  } else if (!completed) {
    text = 'Everything is done'
    action = button('Complete module', onMarkComplete)
  } else if (moduleId < MODULE_COUNT) {
    text = `Module ${moduleId} complete`
    action = (
      <Link to={`/module/${moduleId + 1}`} className={buttonClass}>
        Continue to module {moduleId + 1}
        <Icon name="right" />
      </Link>
    )
  } else {
    text = 'All 10 modules complete'
    action = (
      <Link to="/assessment" className={buttonClass}>
        Go to the final assessment
        <Icon name="right" />
      </Link>
    )
  }

  return (
    <div
      role="region"
      aria-label="Next step"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-card shadow-[0_-8px_24px_-16px_rgb(18_22_43/0.3)] print:hidden"
    >
      <div className="mx-auto flex max-w-[1320px] items-center gap-3 px-4 py-3 sm:gap-4 lg:px-12">
        <p className="min-w-0 flex-1 leading-tight">
          <span className="block text-[13px] text-muted">Next</span>
          <strong className="block truncate" aria-live="polite">
            {text}
          </strong>
        </p>
        {action}
      </div>
    </div>
  )
}
