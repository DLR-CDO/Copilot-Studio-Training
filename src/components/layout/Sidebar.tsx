import { useEffect, useState } from 'react'
import { NavLink, useMatch } from 'react-router-dom'
import { useLearner } from '../../lib/useLearner'
import { countCompletedModules, getModuleProgress, getModuleStatus } from '../../lib/progress'
import { getModuleSections, type ModuleSection } from '../../lib/moduleSections'
import { passPercentFor } from '../../lib/assessments'
import { formatMinutes } from '../../lib/moduleMeta'
import { modules } from '../../content/modules'
import { MODULE_COUNT, type ModuleStatus } from '../../content/types'
import { Icon } from '../ui/Icon'

interface SidebarProps {
  open: boolean
  onClose: () => void
  onOpenSaveLink: () => void
}

const STATUS_LABEL: Record<ModuleStatus, string> = {
  complete: 'complete',
  'in-progress': 'in progress',
  locked: 'locked',
  available: 'not started',
}

function StatusDot({ status, number }: { status: ModuleStatus; number: number }) {
  const base =
    'relative grid size-6 shrink-0 place-items-center rounded-full text-xs font-semibold ring-4 ring-paper'
  if (status === 'complete') {
    return (
      <span className={`${base} bg-teal text-white`}>
        <Icon name="check" className="size-3.5 stroke-[2.4]" />
      </span>
    )
  }
  if (status === 'locked') {
    return (
      <span className={`${base} border border-line bg-paper text-muted`}>
        <Icon name="lock" className="size-3.5" />
      </span>
    )
  }
  return (
    <span
      className={`${base} border-2 bg-card ${
        status === 'in-progress' ? 'border-accent text-accent-text' : 'border-field text-muted'
      }`}
    >
      {number}
    </span>
  )
}

/** Marks the section being read. Does nothing where the browser can't observe scrolling. */
function useSectionInView(sections: ModuleSection[]): string | null {
  const [here, setHere] = useState<string | null>(null)
  const ids = sections.map((s) => s.id).join(',')

  useEffect(() => {
    if (!ids || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setHere(entry.target.id)
        }
      },
      { rootMargin: '-20% 0px -70% 0px' },
    )
    for (const id of ids.split(',')) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [ids])

  return here
}

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `flex min-h-10 items-center rounded-block px-2 py-1 ${
    isActive ? 'bg-accent-soft font-semibold text-accent-text' : 'hover:bg-hover'
  }`

export function Sidebar({ open, onClose, onOpenSaveLink }: SidebarProps) {
  const { state, session } = useLearner()
  const user = session.mode === 'server' ? session.user : null
  const match = useMatch('/module/:id')
  const currentId = match ? Number(match.params.id) : null
  const currentModule = modules.find((m) => m.id === currentId)
  const sections = currentModule
    ? getModuleSections(
        currentModule,
        getModuleProgress(state, currentModule.id),
        passPercentFor(String(currentModule.id)),
      )
    : []
  const here = useSectionInView(sections)
  const completed = countCompletedModules(state)

  const nav = (
    <nav aria-label="Course" className="text-[15px]">
      <div className="px-2 pb-5">
        <p className="mb-2 flex justify-between">
          <span className="font-semibold">Your progress</span>
          <span className="text-muted">
            {completed} of {MODULE_COUNT} modules
          </span>
        </p>
        <div className="h-1.5 overflow-hidden rounded-full bg-line">
          <div
            className="h-full bg-teal transition-[width] duration-500"
            style={{ width: `${(completed / MODULE_COUNT) * 100}%` }}
          />
        </div>
      </div>

      <h2 className="px-2 pb-2 font-body text-[13px] font-semibold text-muted">Modules</h2>
      {/* The line behind the dots is the path through the course. */}
      <ol className="relative before:absolute before:bottom-5 before:left-[19px] before:top-5 before:w-0.5 before:bg-line">
        {modules.map((mod) => {
          const status = getModuleStatus(state, mod.id)
          const isCurrent = mod.id === currentId
          return (
            <li key={mod.id}>
              <NavLink
                to={`/module/${mod.id}`}
                onClick={onClose}
                className={`relative grid min-h-11 grid-cols-[24px_1fr_auto] items-center gap-3 rounded-block px-2 py-1.5 leading-snug ${
                  isCurrent ? 'bg-card font-semibold ring-1 ring-line' : 'hover:bg-hover'
                }`}
              >
                <StatusDot
                  status={isCurrent && status !== 'complete' ? 'in-progress' : status}
                  number={mod.id}
                />
                <span>
                  {mod.title}
                  <span className="sr-only">, {STATUS_LABEL[status]}</span>
                </span>
                <span className="text-[13px] font-normal tabular-nums text-muted">
                  {formatMinutes(mod.estimatedMinutes)}
                </span>
              </NavLink>
              {isCurrent ? (
                <ul
                  aria-label="Sections of this module"
                  className="relative mb-2 ml-[19px] mt-1 border-l-2 border-accent py-1 pl-4"
                >
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        onClick={onClose}
                        aria-current={here === section.id ? 'location' : undefined}
                        className={`flex min-h-9 items-center justify-between gap-2 rounded-md px-2 py-1 ${
                          here === section.id
                            ? 'bg-accent-soft font-semibold text-accent-text'
                            : 'text-ink-soft hover:bg-hover'
                        }`}
                      >
                        <span>
                          {section.label}
                          <span className="sr-only">
                            {section.done ? ' (done)' : ' (not done)'}
                          </span>
                        </span>
                        {section.count ? (
                          <span className="text-[13px] font-normal tabular-nums text-muted">
                            {section.count}
                          </span>
                        ) : section.done ? (
                          <Icon name="check" className="size-4 text-teal-text" />
                        ) : null}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          )
        })}
      </ol>

      <ul className="mt-5 border-t border-line pt-4">
        <li>
          <NavLink to="/assessment" onClick={onClose} className={linkClass}>
            Final assessment
          </NavLink>
        </li>
        {user ? (
          <li>
            <NavLink to="/certificate" onClick={onClose} className={linkClass}>
              My certificate
            </NavLink>
          </li>
        ) : null}
        <li>
          <NavLink to="/progress" onClick={onClose} className={linkClass}>
            Progress
          </NavLink>
        </li>
      </ul>

      <ul className="mt-4 border-t border-line pt-4">
        {[
          ['/', 'Course home'],
          ['/glossary', 'Glossary'],
          ['/cheatsheet', 'Cheat sheet'],
          ['/resources', 'Resources'],
          ['/help', 'Help and support'],
          ...(user?.isAdmin ? [['/admin/completions', 'Admin']] : []),
        ].map(([to, label]) => (
          <li key={to}>
            <NavLink to={to!} end={to === '/'} onClick={onClose} className={linkClass}>
              {label}
            </NavLink>
          </li>
        ))}
        <li>
          <button
            type="button"
            onClick={() => {
              onClose()
              onOpenSaveLink()
            }}
            className="flex min-h-10 w-full items-center gap-2 rounded-block px-2 py-1 text-left font-semibold text-accent-text hover:bg-hover"
          >
            <Icon name="bookmark" className="size-4" />
            Save this link
          </button>
        </li>
      </ul>
    </nav>
  )

  return (
    <>
      {/* Desktop */}
      <aside className="scrollbar-thin sticky top-16 hidden h-[calc(100vh-4rem)] w-[312px] shrink-0 overflow-y-auto border-r border-line bg-paper px-4 pb-28 pt-6 print:hidden lg:block">
        {nav}
      </aside>

      {/* Mobile drawer */}
      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden print:hidden" role="presentation">
          <button
            type="button"
            className="absolute inset-0 bg-ink/40"
            aria-label="Close course navigation"
            onClick={onClose}
          />
          <aside className="absolute inset-y-0 left-0 w-[min(88vw,340px)] overflow-y-auto border-r border-line bg-paper p-4 shadow-xl">
            <div className="mb-2 flex justify-end">
              <button
                type="button"
                className="grid size-11 place-items-center rounded-block hover:bg-hover"
                aria-label="Close course navigation"
                onClick={onClose}
              >
                <Icon name="close" />
              </button>
            </div>
            {nav}
          </aside>
        </div>
      ) : null}
    </>
  )
}
