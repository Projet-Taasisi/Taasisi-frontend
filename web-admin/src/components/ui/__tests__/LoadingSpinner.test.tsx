import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import LoadingSpinner from '../LoadingSpinner'

describe('LoadingSpinner Component', () => {
  it('renders with default props', () => {
    render(<LoadingSpinner />)
    expect(screen.getByText('Chargement...')).toBeInTheDocument()
  })

  it('renders with custom text', () => {
    render(<LoadingSpinner text="Chargement des données..." />)
    expect(screen.getByText('Chargement des données...')).toBeInTheDocument()
  })

  it('renders without text when text is empty', () => {
    render(<LoadingSpinner text="" />)
    expect(screen.queryByText(/chargement/i)).not.toBeInTheDocument()
  })

  it('applies correct size classes', () => {
    const { rerender } = render(<LoadingSpinner size="sm" />)
    expect(document.querySelector('.w-4')).toBeInTheDocument()

    rerender(<LoadingSpinner size="xl" />)
    expect(document.querySelector('.w-12')).toBeInTheDocument()
  })

  it('applies correct color classes', () => {
    const { rerender } = render(<LoadingSpinner color="primary" />)
    expect(document.querySelector('.text-edu-primary-600')).toBeInTheDocument()

    rerender(<LoadingSpinner color="secondary" />)
    expect(document.querySelector('.text-edu-secondary-600')).toBeInTheDocument()

    rerender(<LoadingSpinner color="white" />)
    expect(document.querySelector('.text-white')).toBeInTheDocument()
  })
})
