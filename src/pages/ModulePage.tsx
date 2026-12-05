import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getModuleById } from '../content/modules'
import { useLearner } from '../lib/useLearner'
import {
  canMarkModuleComplete,
  describeMissingRequirements,
  getModuleProgress,
  getModuleStatus,
  isModuleUnlocked,
  isQuizPassed,
} from '../lib/progress'
import { ModuleDiagram } from '../components/diagrams'
import { ConceptSection } from '../components/module/ConceptSection'
import { BuildStepper } from '../components/module/BuildStepper'
import { Tips, WatchOut } from '../components/module/WatchOut'
import { ScreenshotFigure } from '../components/module/ScreenshotFigure'
import { HarnessBanner } from '../components/module/Harness'
import { TryIt } from '../components/module/TryIt'
import { GoDeeper } from '../components/module/GoDeeper'
import { ModuleFooterNav } from '../components/module/ModuleFooterNav'
import { NextStepBar } from '../components/module/NextStepBar'
import { SectionHeading } from '../components/module/SectionHeading'
import { NotesBox } from '../components/module/NotesBox'
import { Quiz } from '../components/module/Quiz'
import { MODULE_QUIZ_SIZE, passPercentFor } from '../lib/assessments'
import { Celebration } from '../components/module/Celebration'
import { formatMinutes, freshnessLine, harnessLabel } from '../lib/moduleMeta'
import { BeforeYouStart } from '../components/module/BeforeYouStart'

export function ModulePage() {
  const { id } = useParams()
  const moduleId = Number(id)
  const { state, updateModule } = useLearner()
  const [celebrate, setCelebrate] = useState(false)

  // The page is keyed by module id, so this runs once per module visit.
  useEffect(() => {
    // Deep links with a hash (search results) are scrolled by useHashHighlight instead.
    if (window.location.hash) return
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [])

  const mod = getModuleById(moduleId)

  const progress = getModuleProgress(state, moduleId)
  const unlocked = isModuleUnlocked(state, moduleId)
  const status = getModuleStatus(state, moduleId)

  const stepIds = useMemo(() => mod?.buildSteps.map((s) => s.id) ?? [], [mod])
  const passPercent = passPercentFor(String(moduleId))

  const completion = useMemo(() => {
    if (!mod) return { ready: false, missingItems: [] }
    // Treat build steps as the checklist gate. The quiz must be passed at the module's pass mark.
    const result = canMarkModuleComplete(
      {
        ...progress,
        checklist: Object.fromEntries(
          stepIds.map((sid) => [sid, progress.buildSteps[sid] === true]),
        ),
      },
      { checklistIds: stepIds, requireTryIt: true, passPercent },
    )
    return {
      ready: result.ready,
      missingItems: describeMissingRequirements(result.missing, stepIds),
    }
  }, [mod, progress, stepIds, passPercent])

  const onToggleStep = useCallback(
    (stepId: string, value: boolean) => {
      updateModule(moduleId, {
        buildSteps: { ...progress.buildSteps, [stepId]: value },
      })
    },
    [moduleId, progress.buildSteps, updateModule],
  )

  const onToggleTryIt = useCallback(
    (done: boolean) => {
      updateModule(moduleId, { tryItDone: done })
    },
    [moduleId, updateModule],
  )

  const onReflection = useCallback(
    (reflection: string) => {
      updateModule(moduleId, { reflection })
    },
    [moduleId, updateModule],
  )

  const onNotes = useCallback(
    (notes: string) => {
      updateModule(moduleId, { notes })
    },
    [moduleId, updateModule],
  )

  const onMarkComplete = useCallback(() => {
    if (!completion.ready || progress.completed) return
    updateModule(moduleId, { completed: true })
    setCelebrate(true)
  }, [completion.ready, progress.completed, moduleId, updateModule])

  if (!mod || !Number.isInteger(moduleId) || moduleId < 1 || moduleId > 10) {
    return (
      <div className="mx-auto max-w-xl py-16 text-center">
        <h1 className="font-display text-2xl font-bold">Module not found</h1>
        <Link to="/" className="mt-4 inline-block text-violet underline">
          Back home
        </Link>
      </div>
    )
  }

  const gallery = mod.screenshots.filter((shot) => !shot.afterStep)

  // Some modules open "In plain words" with the same sentence as the lead; show it once.
  const conceptBlocks = mod.concept.filter(
    (block, i) =>
      !(
        i === 0 &&
        block.type === 'paragraph' &&
        block.tokens.map((t) => t.text).join('') === mod.whyItMatters
      ),
  )

  const statusLabel =
    status === 'complete'
      ? 'Complete'
      : status === 'in-progress'
        ? 'In progress'
        : status === 'locked'
          ? 'Locked'
          : 'Not started'

  return (
    <>
      <article className="mx-auto min-w-0 max-w-[720px] pb-24 print:max-w-none print:pb-0">
        {!unlocked ? (
          <div role="status" className="mb-6 rounded-block bg-sun-soft px-4 py-3 text-[15px]">
            This module is still locked in the recommended path. You can read ahead, but the quiz
            stays disabled until you complete prior modules — or turn on <strong>Free roam</strong>{' '}
            with this course&apos;s Settings button at the top of the page.
          </div>
        ) : null}

        <header>
          <h1 className="font-display text-[32px] font-bold leading-[1.1] tracking-tight sm:text-[40px]">
            <span className="sr-only">Module {moduleId}: </span>
            {mod.title}
          </h1>
          <ul className="mt-3 flex flex-wrap text-[15px] text-muted [&>li:not(:last-child)]:after:mx-2.5 [&>li:not(:last-child)]:after:content-['·']">
            <li>Module {moduleId} of 10</li>
            <li>Estimated time: {formatMinutes(mod.estimatedMinutes)}</li>
            <li>{harnessLabel(mod.harness)}</li>
            <li
              className={
                status === 'complete'
                  ? 'font-semibold text-teal-text'
                  : status === 'in-progress'
                    ? 'font-semibold text-violet-text'
                    : ''
              }
            >
              {statusLabel}
            </li>
          </ul>
          <p className="mt-6 max-w-[60ch] text-lg leading-normal sm:text-xl">
            <span className="sr-only">Why it matters: </span>
            {mod.whyItMatters}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-line pt-4 text-sm text-muted">
            <p>{freshnessLine(mod)}</p>
            <button
              type="button"
              onClick={() => window.print()}
              className="py-1 text-violet-text underline underline-offset-2 print:hidden"
            >
              Print summary
            </button>
          </div>
          {mod.harness === 'standard' ? <HarnessBanner className="mt-1" /> : null}
        </header>

        <div className="mt-14 space-y-16 [&>section]:scroll-mt-24">
          <ConceptSection blocks={conceptBlocks} goodToKnow={mod.goodToKnow} />

          <section id="diagram">
            <SectionHeading>Diagram</SectionHeading>
            <ModuleDiagram id={mod.diagram} />
          </section>

          {mod.id === 1 ? <BeforeYouStart defaultOpen /> : null}

          <BuildStepper
            steps={mod.buildSteps}
            checked={progress.buildSteps}
            onToggle={onToggleStep}
            completed={progress.completed}
            screenshots={mod.screenshots}
          />

          <WatchOut items={mod.watchOuts} />

          <Tips items={mod.tips ?? []} />

          {gallery.length > 0 ? (
            <section id="screenshots" className="space-y-6">
              <SectionHeading>Screenshots</SectionHeading>
              {gallery.map((shot) => (
                <ScreenshotFigure key={shot.id} shot={shot} />
              ))}
            </section>
          ) : null}

          <TryIt
            text={mod.tryIt}
            done={progress.tryItDone}
            reflection={progress.reflection}
            onToggle={onToggleTryIt}
            onReflection={onReflection}
          />

          <Quiz
            scope={String(moduleId)}
            summary={`${MODULE_QUIZ_SIZE} questions drawn at random · pass mark ${passPercent}%`}
            locked={!unlocked}
            bestPercent={progress.quizBestPercent}
            attempts={progress.quizAttempts}
          />

          <NotesBox value={progress.notes} onChange={onNotes} />

          <GoDeeper links={mod.goDeeper} />
        </div>

        <ModuleFooterNav
          moduleId={moduleId}
          canComplete={completion.ready}
          missingItems={completion.missingItems}
          completed={progress.completed}
          onMarkComplete={onMarkComplete}
        />
      </article>

      <NextStepBar
        moduleId={moduleId}
        stepIds={stepIds}
        checkedSteps={progress.buildSteps}
        tryItDone={progress.tryItDone}
        quizPassed={isQuizPassed(progress, passPercent)}
        completed={progress.completed}
        onFinishStep={(stepId) => onToggleStep(stepId, true)}
        onMarkComplete={onMarkComplete}
      />

      <Celebration active={celebrate} onDone={() => setCelebrate(false)} />
    </>
  )
}
