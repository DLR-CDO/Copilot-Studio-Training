import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from '../../App'
import { COURSE_URL } from '../../content/support'
import { hasSavedLink } from '../../lib/savedLink'

function renderApp() {
  return render(
    <MemoryRouter initialEntries={['/module/1']}>
      <App />
    </MemoryRouter>,
  )
}

const dialog = () =>
  screen.queryByRole('dialog', { name: 'Save this link before you close the page' })

describe('Save this link reminder', () => {
  it('shows on every visit until the learner says they saved it', async () => {
    localStorage.clear()
    const user = userEvent.setup()
    const first = renderApp()
    expect(await screen.findByRole('dialog', { name: /Save this link/ })).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: 'Course link' })).toHaveValue(COURSE_URL)
    // The app shell can mount again once the session loads, so wait for the dialog that stays.
    await waitFor(() => expect(screen.getByRole('button', { name: "I've saved it" })).toHaveFocus())

    await user.keyboard('{Escape}')
    expect(dialog()).not.toBeInTheDocument()
    expect(hasSavedLink()).toBe(false)
    first.unmount()

    const second = renderApp()
    expect(await screen.findByRole('dialog', { name: /Save this link/ })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: "I've saved it" }))
    expect(dialog()).not.toBeInTheDocument()
    expect(hasSavedLink()).toBe(true)
    second.unmount()

    renderApp()
    await screen.findByRole('heading', { level: 1 })
    expect(dialog()).not.toBeInTheDocument()
  })

  it('opens again from Save this link in the course menu', async () => {
    const user = userEvent.setup()
    renderApp()
    await screen.findByRole('heading', { level: 1 })
    expect(dialog()).not.toBeInTheDocument()
    await user.click(screen.getAllByRole('button', { name: 'Save this link' })[0]!)
    expect(dialog()).toBeInTheDocument()
  })
})
