export const HARNESSES_URL =
  'https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview'

/** Folded by default: it applies to every standard module, so it shouldn't lead each page. */
export function HarnessBanner({ className = '' }: { className?: string }) {
  return (
    <details className={`text-sm text-muted ${className}`}>
      <summary className="w-fit cursor-pointer py-1.5">About the standard harness</summary>
      <p className="max-w-[64ch] pb-2 text-ink-soft">
        <strong>This course teaches agents on the standard harness.</strong> Copilot Studio also has
        the Microsoft Copilot and Customer Conversation harnesses, which look and work differently.{' '}
        <a
          href={HARNESSES_URL}
          target="_blank"
          rel="noreferrer"
          className="text-accent-text underline underline-offset-2"
        >
          Compare the harnesses on Microsoft Learn
        </a>
        .
      </p>
    </details>
  )
}
