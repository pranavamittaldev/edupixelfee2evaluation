import { renderHook, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { useFetch } from '../hooks/useFetch'
import { jsonResponse } from './helpers'

describe('useFetch', () => {
  it('is loading first, then gives back the data', async () => {
    vi.stubGlobal('fetch', vi.fn(() => jsonResponse([{ id: 1 }])))

    const { result } = renderHook(() => useFetch('http://test/items'))

    expect(result.current.loading).toBe(true)
    await waitFor(() => expect(result.current.loading).toBe(false))
    expect(result.current.data).toEqual([{ id: 1 }])
    expect(result.current.error).toBe('')
  })

  it('gives a friendly error when the server cannot be reached', async () => {
    vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new TypeError('Failed to fetch'))))

    const { result } = renderHook(() => useFetch('http://test/items'))

    await waitFor(() => expect(result.current.error).toBe('Could not reach the server. Check your connection.'))
  })

  it('explains a 404 answer', async () => {
    vi.stubGlobal('fetch', vi.fn(() => jsonResponse({}, 404)))

    const { result } = renderHook(() => useFetch('http://test/missing'))

    await waitFor(() => expect(result.current.error).toBe('Nothing was found (error 404).'))
  })

  it('does not fetch anything while the url is null', () => {
    const fakeFetch = vi.fn()
    vi.stubGlobal('fetch', fakeFetch)

    const { result } = renderHook(() => useFetch(null))

    expect(fakeFetch).not.toHaveBeenCalled()
    expect(result.current.loading).toBe(false)
  })
})
