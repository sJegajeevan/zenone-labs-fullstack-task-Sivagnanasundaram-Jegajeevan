import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import TaskCard from '../../components/dashboard/TaskCard'

describe('TaskCard', () => {
  it('renders task details and forwards status, edit, and delete actions', async () => {
    const user = userEvent.setup()
    const task = {
      id: 21,
      userId: 7,
      title: 'Prepare release',
      description: 'Check the deployment checklist.',
      status: 'In Progress',
      dueDate: '2030-07-08T00:00:00.000Z',
    }
    const onDelete = vi.fn()
    const onEdit = vi.fn()
    const onStatusChange = vi.fn()
    const formattedDueDate = new Intl.DateTimeFormat(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(task.dueDate))

    render(
      <TaskCard
        task={task}
        showOwner
        isBusy={false}
        onDelete={onDelete}
        onEdit={onEdit}
        onStatusChange={onStatusChange}
      />,
    )

    expect(screen.getByRole('heading', { name: 'Prepare release' })).toBeInTheDocument()
    expect(screen.getByText('Check the deployment checklist.')).toBeInTheDocument()
    expect(screen.getByText('Owner user #7')).toBeInTheDocument()
    expect(screen.getByText(formattedDueDate)).toBeInTheDocument()

    const status = screen.getByRole('combobox', { name: 'Status for Prepare release' })
    expect(status).toHaveValue('In Progress')
    fireEvent.change(status, { target: { value: 'Completed' } })
    expect(onStatusChange).toHaveBeenCalledWith(task, 'Completed')

    await user.click(screen.getByRole('button', { name: 'Edit Prepare release' }))
    await user.click(screen.getByRole('button', { name: 'Delete Prepare release' }))
    expect(onEdit).toHaveBeenCalledWith(task)
    expect(onDelete).toHaveBeenCalledWith(task)
  })
})
