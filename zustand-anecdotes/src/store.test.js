import { describe, it, expect, beforeEach, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'

vi.mock('./services/anecdotes', () => ({
  default: {
    getAll: vi.fn(),
    createNew: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  }
}))

import anecdoteService from './services/anecdotes'
import useAnecdoteStore, { useAnecdotes, useAnecdoteActions } from './store'

beforeEach(() => {
  useAnecdoteStore.setState({ anecdotes: [], filter: '' })
  vi.clearAllMocks()
})

describe('useAnecdoteActions', () => {
  it('initialize loads anecdotes from backend', async () => {
    const mockAnecdotes = [{ id: '1', content: 'Test anecdote', votes: 0 }]
    anecdoteService.getAll.mockResolvedValue(mockAnecdotes)

    const { result } = renderHook(() => useAnecdoteActions())

    await act(async () => {
      await result.current.initialize()
    })

    const { result: anecdotesResult } = renderHook(() => useAnecdotes())
    expect(anecdotesResult.current).toEqual(mockAnecdotes)
  })

  it('vote increases votes count', async () => {
    const anecdote = { id: '1', content: 'Test', votes: 0 }
    useAnecdoteStore.setState({ anecdotes: [anecdote] })
    anecdoteService.update.mockResolvedValue({ ...anecdote, votes: 1 })

    const { result } = renderHook(() => useAnecdoteActions())

    await act(async () => {
      await result.current.vote('1')
    })

    const { result: anecdotesResult } = renderHook(() => useAnecdotes())
    expect(anecdotesResult.current[0].votes).toBe(1)
  })
})

describe('useAnecdotes ordering and filtering', () => {
  const anecdotes = [
    { id: '1', content: 'Low votes', votes: 1 },
    { id: '2', content: 'High votes', votes: 10 },
    { id: '3', content: 'Medium votes', votes: 5 },
  ]

  beforeEach(() => {
    useAnecdoteStore.setState({ anecdotes, filter: '' })
  })

  it('returns anecdotes ordered by votes, descending', () => {
    const { result } = renderHook(() => useAnecdotes())
    expect(result.current.map(a => a.id)).toEqual(['2', '3', '1'])
  })

  it('filters anecdotes by content', () => {
    useAnecdoteStore.setState({ filter: 'high' })
    const { result } = renderHook(() => useAnecdotes())
    expect(result.current).toHaveLength(1)
    expect(result.current[0].content).toBe('High votes')
  })

  it('returns all anecdotes when filter is empty', () => {
    const { result } = renderHook(() => useAnecdotes())
    expect(result.current).toHaveLength(3)
  })
})