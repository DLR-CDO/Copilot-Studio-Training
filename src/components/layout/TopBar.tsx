import { Link } from 'react-router-dom'
import { useLearner } from '../../lib/useLearner'
import { Icon } from '../ui/Icon'

interface TopBarProps {
  onOpenSidebar: () => void
  sidebarOpen: boolean
  onOpenSettings: () => void
  onOpenSearch: () => void
}

function logoUrl(): string {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`
  return `${base}assets/digital-realty-logo.png`
}

export function TopBar({ onOpenSidebar, sidebarOpen, onOpenSettings, onOpenSearch }: TopBarProps) {
  const { session, serverStatus } = useLearner()
  const user = session.mode === 'server' ? session.user : null

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-card print:hidden">
      <div className="flex h-16 items-center gap-2 px-4 sm:gap-4 lg:px-6">
        <button
          type="button"
          className="-ml-2 grid size-11 place-items-center rounded-block hover:bg-hover lg:hidden"
          onClick={onOpenSidebar}
          aria-label="Open course navigation"
          aria-expanded={sidebarOpen}
        >
          <Icon name="menu" />
        </button>

        {/* The logo file is black on white, so it keeps a white plate in dark mode. */}
        <Link to="/" aria-label="Digital Realty, course home" className="shrink-0 rounded bg-white">
          <img
            src={logoUrl()}
            width={680}
            height={265}
            alt="Digital Realty"
            className="h-7 w-auto sm:h-[34px]"
          />
        </Link>

        <p className="min-w-0 flex-1 truncate font-semibold sm:border-l sm:border-line sm:pl-4">
          <span className="sm:hidden">Copilot Studio Fundamentals</span>
          <span className="hidden sm:inline">
            Copilot Studio Fundamentals: Build Your First Agent
          </span>
        </p>

        <button
          type="button"
          onClick={onOpenSearch}
          className="flex size-11 shrink-0 items-center justify-center gap-2.5 rounded-block text-ink hover:bg-hover md:h-10 md:w-64 md:justify-start md:border md:border-line md:bg-paper md:px-3 md:text-muted md:hover:border-field md:hover:bg-paper"
          aria-label="Search course (Ctrl+K)"
        >
          <Icon name="search" />
          <span className="hidden flex-1 text-left md:inline">Search</span>
          <kbd className="hidden rounded border border-line bg-card px-1.5 py-px font-body text-xs md:inline">
            Ctrl K
          </kbd>
        </button>

        {user ? (
          <p className="hidden max-w-[12rem] truncate text-sm md:block" title={user.email}>
            {serverStatus?.name || user.email}
          </p>
        ) : null}

        <button
          type="button"
          onClick={onOpenSettings}
          className="h-10 shrink-0 rounded-block px-3 text-sm hover:bg-hover"
        >
          Settings
        </button>
      </div>
    </header>
  )
}
