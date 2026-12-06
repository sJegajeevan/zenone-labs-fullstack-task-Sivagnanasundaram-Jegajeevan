import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import LoginPage from '../../pages/LoginPage'
import RegisterPage from '../../pages/RegisterPage'
import { apiClient } from '../../api/apiClient'

vi.mock('../../api/apiClient', () => ({
  apiClient: { post: vi.fn() },
  setAuthToken: vi.fn(),
}))

function renderWithRouter(page) {
  return render(<MemoryRouter>{page}</MemoryRouter>)
}

describe('authentication form validation', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('shows login validation errors without making an API request', async () => {
    const user = userEvent.setup()
    renderWithRouter(<LoginPage />)

    await user.click(screen.getByRole('button', { name: 'Sign in' }))

    expect(await screen.findByText('Enter your email address.')).toBeInTheDocument()
    expect(screen.getByText('Enter your password.')).toBeInTheDocument()
    expect(apiClient.post).not.toHaveBeenCalled()
  })

  it('rejects a malformed login email without making an API request', async () => {
    const user = userEvent.setup()
    renderWithRouter(<LoginPage />)

    await user.type(screen.getByLabelText('Email address'), 'not-an-email')
    await user.type(screen.getByLabelText('Password'), 'not-empty')
    await user.click(screen.getByRole('button', { name: 'Sign in' }))

    expect(await screen.findByText('Enter a valid email address.')).toBeInTheDocument()
    expect(apiClient.post).not.toHaveBeenCalled()
  })

  it('shows registration validation errors without making an API request', async () => {
    const user = userEvent.setup()
    renderWithRouter(<RegisterPage />)

    await user.click(screen.getByRole('button', { name: 'Create account' }))

    expect(await screen.findByText('Enter your full name.')).toBeInTheDocument()
    expect(screen.getByText('Enter your email address.')).toBeInTheDocument()
    expect(screen.getByText('Create a password.')).toBeInTheDocument()
    expect(apiClient.post).not.toHaveBeenCalled()
  })
})
