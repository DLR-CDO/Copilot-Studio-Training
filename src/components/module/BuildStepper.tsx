import { useId, useState } from 'react'
import type { BuildStep, InlineToken, Screenshot } from '../../content/types'
import { Icon } from '../ui/Icon'
import { RichText } from './RichText'
import { ScreenshotFigure } from './ScreenshotFigure'
import { SectionHeading } from './SectionHeading'
import { stepCheckboxId } from '../../lib/moduleSections'

function plainText(tokens: InlineToken[]): string {
  return tokens.map((token) => token.text).join('')
}

interface BuildStepperProps {
  steps: BuildStep[]
  checked: Record<string, boolean>
  onToggle: (stepId: string, value: boolean) => void
  /** The module was completed before some of these steps existed. */
  completed?: boolean
  /** Screenshots with `afterStep` set are shown right after that step. */
  screenshots?: Screenshot[]
}

export function BuildStepper({
  steps,
  checked,
  onToggle,
  completed = false,
  screenshots = [],
}: BuildStepperProps) {
  const [showAll, setShowAll] = useState(false)
  const done = steps.filter((s) => checked[s.id]).length
  const newSteps = steps.length - done
  const ratio = steps.length === 0 ? 0 : done / steps.length
  const currentIndex = steps.findIndex((s) => !checked[s.id])
  const idPrefix = useId()

  const finishStep = (index: number) => {
    const step = steps[index]!
    onToggle(step.id, true)
    const next = steps.slice(index + 1).find((s) => !checked[s.id])
    if (!next) return
    // Wait for the next step to become the highlighted one, then bring it into view.
    requestAnimationFrame(() => {
      const box = document.getElementById(stepCheckboxId(next.id))
      box?.focus({ preventScroll: true })
      box?.closest('li')?.scrollIntoView({ block: 'center', behavior: 'smooth' })
    })
  }

  return (
    <section id="build" className="scroll-mt-24">
      <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1">
        <SectionHeading>Build it</SectionHeading>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <button
            type="button"
            aria-pressed={showAll}
            onClick={() => setShowAll((v) => !v)}
            className="rounded py-1 text-[15px] text-violet-text underline underline-offset-4 print:hidden"
          >
            {showAll ? 'Fold finished steps' : 'Show all steps in full'}
          </button>
          <p className="tabular-nums text-muted">
            {completed && newSteps > 0
              ? `Module complete · ${newSteps} new step${newSteps === 1 ? '' : 's'} to review`
              : `${done}/${steps.length} steps`}
          </p>
        </div>
      </div>
      <div
        className="mb-2 h-1.5 overflow-hidden rounded-full bg-line"
        role="progressbar"
        aria-valuenow={done}
        aria-valuemin={0}
        aria-valuemax={steps.length}
        aria-label="Build steps progress"
      >
        <div
          className="h-full bg-teal transition-[width] duration-300"
          style={{ width: `${ratio * 100}%` }}
        />
      </div>
      <ol>
        {steps.map((step, index) => {
          const isChecked = checked[step.id] === true
          const isCurrent = index === currentIndex
          // Finished steps fold to one line; upcoming steps stay readable so learners can read ahead.
          const folded = isChecked && !showAll
          const hasSubsteps = (step.substeps?.length ?? 0) > 0
          const shots = screenshots.filter((shot) => shot.afterStep === step.id)
          const inputId = stepCheckboxId(step.id)
          return (
            <li
              key={step.id}
              data-current-step={isCurrent ? 'true' : undefined}
              className={
                isCurrent
                  ? 'my-3 scroll-mt-24 rounded-block border border-violet bg-paper px-4 py-5 sm:-mx-5 sm:px-5 sm:py-6'
                  : `border-b border-line ${folded ? 'py-3' : 'py-5'}`
              }
            >
              <div
                data-verify={step.verify ? 'true' : undefined}
                className={`grid grid-cols-[auto_1fr_auto] gap-x-4 ${folded ? 'items-center' : 'items-start'}`}
              >
                <span
                  className={`grid size-7 place-items-center rounded-full text-sm font-semibold tabular-nums ${
                    isChecked
                      ? 'bg-teal text-white'
                      : isCurrent
                        ? 'bg-violet text-on-violet'
                        : 'bg-ink text-paper'
                  }`}
                  aria-hidden="true"
                >
                  {isChecked ? <Icon name="check" className="size-4 stroke-[2.4]" /> : index + 1}
                </span>
                <div className={`min-w-0 ${isCurrent ? 'text-lg leading-relaxed' : ''}`}>
                  <label
                    htmlFor={inputId}
                    className={`block cursor-pointer ${folded ? 'truncate text-muted' : ''}`}
                  >
                    <RichText tokens={step.tokens} inLabel />
                  </label>
                  {hasSubsteps ? (
                    <ol
                      id={`${idPrefix}-${step.id}-substeps`}
                      className={`mt-2 list-[lower-alpha] space-y-1.5 pl-5 text-base ${folded ? 'hidden' : ''}`}
                    >
                      {step.substeps!.map((sub, subIndex) => (
                        <li key={subIndex} data-verify={sub.verify ? 'true' : undefined}>
                          <RichText tokens={sub.tokens} />
                        </li>
                      ))}
                    </ol>
                  ) : null}
                </div>
                <input
                  id={inputId}
                  type="checkbox"
                  value={plainText(step.tokens)}
                  aria-describedby={hasSubsteps ? `${idPrefix}-${step.id}-substeps` : undefined}
                  className="mt-0.5 size-6 shrink-0 cursor-pointer accent-teal"
                  checked={isChecked}
                  onChange={(e) => onToggle(step.id, e.target.checked)}
                />
              </div>
              {folded ? null : (
                <div className="ml-11 space-y-4 empty:hidden [&>*:first-child]:mt-4">
                  {shots.map((shot) => (
                    <ScreenshotFigure key={shot.id} shot={shot} />
                  ))}
                  {isCurrent ? (
                    <button
                      type="button"
                      onClick={() => finishStep(index)}
                      className="inline-flex min-h-11 items-center gap-2 rounded-block bg-violet px-5 text-[15px] font-semibold text-on-violet hover:bg-violet-text print:hidden"
                    >
                      {steps.slice(index + 1).some((s) => !checked[s.id])
                        ? 'Done, next step'
                        : 'Done'}
                    </button>
                  ) : null}
                </div>
              )}
            </li>
          )
        })}
      </ol>
    </section>
  )
}
