import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import Search from '../pages/admin/Search'
import { renderWithProviders } from './helpers'

function rowCount() {
  const table = screen.getByRole('table')
  return within(table).getAllByRole('row').length - 1 // minus the header row
}

describe('Admin student search', () => {
  it('shows all 6 students at first', () => {
    renderWithProviders(<Search />)
    expect(rowCount()).toBe(6)
    expect(screen.getByText('Showing 6 Students')).toBeInTheDocument()
  })

  it('filters by name and by group together', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Search />)

    await user.type(screen.getByLabelText(/Roll Number \/ Name/i), 'sharma')
    expect(screen.getByText('Showing 2 Students')).toBeInTheDocument()

    await user.selectOptions(screen.getByLabelText(/Group \/ Class Section/i), '10-B')
    expect(screen.getByText('Showing 1 Students')).toBeInTheDocument()
  })

  it('shows a message when nothing matches', async () => {
    const user = userEvent.setup()
    renderWithProviders(<Search />)

    await user.type(screen.getByLabelText(/Roll Number \/ Name/i), 'nobody')
    expect(screen.getByText('No students match these filters.')).toBeInTheDocument()
  })
})
