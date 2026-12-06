import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import TaskFormModal from '../../components/dashboard/TaskFormModal'

function getLocalDateOffset(offsetDays) {
  const date = new Date()
  date.setDate(date.getDate() + offsetDays)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

describe('TaskFormModal', () => {
  it('requires a title before submitting a create form', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()

    render(
      <TaskFormModal
        isSaving={false}
        onClose={vi.fn()}
        onSubmit={onSubmit}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Create task' }))

    expect(await screen.findByText('Enter a title for this task.')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('rejects a status that is not supported when editing a task', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()

    render(
      <TaskFormModal
        task={{ title: 'Existing task', status: 'Blocked' }}
        isSaving={false}
        onClose={vi.fn()}
        onSubmit={onSubmit}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Save changes' }))

    expect(await screen.findByText('Choose a valid task status.')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('sets the date minimum to today and rejects a past due date', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()

    render(
      <TaskFormModal
        isSaving={false}
        onClose={vi.fn()}
        onSubmit={onSubmit}
      />,
    )

    const dueDate = screen.getByLabelText('Due date')
    expect(dueDate).toHaveAttribute('min', getLocalDateOffset(0))

    await user.type(screen.getByLabelText(/Title/), 'Prepare release')
    fireEvent.change(dueDate, { target: { value: getLocalDateOffset(-1) } })
    await user.click(screen.getByRole('button', { name: 'Create task' }))

    expect(
      await screen.findByText('Due date cannot be earlier than today.'),
    ).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })
})
