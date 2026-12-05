import type { Module, ModuleProgress } from '../content/types'
import { isQuizPassed } from './progress'

export interface ModuleSection {
  id: string
  label: string
  done: boolean
  /** Shown instead of a tick, for example "3 of 8". */
  count?: string
}

/** The sections a module page shows, in order, with what the learner has finished. */
export function getModuleSections(
  mod: Module,
  progress: ModuleProgress,
  passPercent: number,
): ModuleSection[] {
  const stepIds = mod.buildSteps.map((s) => s.id)
  const stepsDone = stepIds.filter((id) => progress.buildSteps[id]).length
  const hasGallery = mod.screenshots.some((shot) => !shot.afterStep)
  return [
    { id: 'concept', label: 'In plain words', done: true },
    { id: 'diagram', label: 'Diagram', done: true },
    {
      id: 'build',
      label: 'Build it',
      done: stepsDone === stepIds.length,
      count: `${stepsDone} of ${stepIds.length}`,
    },
    ...(mod.watchOuts.length > 0 ? [{ id: 'watch-out', label: 'Watch out', done: true }] : []),
    ...((mod.tips?.length ?? 0) > 0 ? [{ id: 'tips', label: 'Tips', done: true }] : []),
    ...(hasGallery ? [{ id: 'screenshots', label: 'Screenshots', done: true }] : []),
    { id: 'try-it', label: 'Try it', done: progress.tryItDone },
    { id: 'quiz', label: 'Knowledge check', done: isQuizPassed(progress, passPercent) },
    { id: 'notes', label: 'My notes', done: progress.notes.trim().length > 0 },
    { id: 'go-deeper', label: 'Go deeper', done: true },
  ]
}

/** The id of the checkbox for a build step, so other parts of the page can move focus to it. */
export function stepCheckboxId(stepId: string): string {
  return `build-${stepId}`
}
