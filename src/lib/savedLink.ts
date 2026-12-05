const SAVED_KEY = 'agent-academy-link-saved'

/** True once the learner has confirmed, in this browser, that they saved the course link. */
export function hasSavedLink(): boolean {
  try {
    return localStorage.getItem(SAVED_KEY) === 'yes'
  } catch {
    return false
  }
}

export function rememberSavedLink(): void {
  try {
    localStorage.setItem(SAVED_KEY, 'yes')
  } catch {
    // Storage is blocked: the reminder simply shows again next visit.
  }
}
