import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from '../App'

describe('App Component', () => {
  it('renders the application header', () => {
    render(<App />)
    expect(screen.getByText(/task manager/i)).toBeInTheDocument()
  })

  it('renders the health check component', () => {
    render(<App />)
    expect(screen.getByText(/system health/i)).toBeInTheDocument()
  })

  it('renders the todo form', () => {
    render(<App />)
    expect(screen.getByText(/add new task/i)).toBeInTheDocument()
  })
})
