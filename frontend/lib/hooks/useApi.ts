/**
 * React Hooks for API calls
 *
 * These custom hooks provide a clean way to:
 * - Fetch data from Laravel backend
 * - Handle loading and error states
 * - Trigger refetches
 * - Mutate data (create, update, delete)
 */

'use client'

import { useState, useEffect, useCallback } from 'react'
import { api } from '../api'

// Generic state for API calls
interface UseApiState<T> {
  data: T | null
  loading: boolean
  error: string | null
  refetch: () => Promise<void>
}

/**
 * Hook for fetching data from API
 *
 * @param url - API endpoint
 * @param options - Configuration options
 * @returns Object with data, loading, error states and refetch function
 */
export function useApi<T = any>(
  url: string,
  options?: {
    immediate?: boolean // Fetch on mount (default: true)
    params?: any
  }
): UseApiState<T> {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchData = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const result = await api.get<T>(url, options?.params)
      setData(result)
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || 'An error occurred')
      console.error('API fetch error:', err)
    } finally {
      setLoading(false)
    }
  }, [url, options?.params])

  useEffect(() => {
    if (options?.immediate !== false) {
      fetchData()
    }
  }, [fetchData, options?.immediate])

  return { data, loading, error, refetch: fetchData }
}

/**
 * Hook for mutations (POST, PUT, DELETE)
 *
 * @returns Object with mutation function and state
 */
export function useMutation<TData = any, TVariables = any>() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [data, setData] = useState<TData | null>(null)

  const mutate = useCallback(async (
    method: 'post' | 'put' | 'patch' | 'delete',
    url: string,
    variables?: TVariables
  ): Promise<TData | null> => {
    try {
      setLoading(true)
      setError(null)

      let result: TData
      if (method === 'delete') {
        result = await api.delete<TData>(url)
      } else {
        result = await api[method]<TData>(url, variables)
      }

      setData(result)
      return result
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || 'An error occurred'
      setError(errorMessage)
      console.error('Mutation error:', err)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  return { mutate, loading, error, data }
}

/**
 * Hook for form submissions
 *
 * @returns Object with submit function and state
 */
export function useFormSubmit<TData = any, TFormData = any>() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [errors, setErrors] = useState<Record<string, string[]>>({})
  const [data, setData] = useState<TData | null>(null)
  const [success, setSuccess] = useState(false)

  const submit = useCallback(async (
    url: string,
    formData: TFormData,
    method: 'post' | 'put' | 'patch' = 'post'
  ): Promise<boolean> => {
    try {
      setLoading(true)
      setError(null)
      setErrors({})
      setSuccess(false)

      const result = await api[method]<TData>(url, formData)
      setData(result)
      setSuccess(true)
      return true
    } catch (err: any) {
      // Handle Laravel validation errors
      if (err.response?.status === 422 && err.response?.data?.errors) {
        setErrors(err.response.data.errors)
      }

      const errorMessage = err.response?.data?.message || err.message || 'Submission failed'
      setError(errorMessage)
      console.error('Form submission error:', err)
      return false
    } finally {
      setLoading(false)
    }
  }, [])

  const reset = useCallback(() => {
    setError(null)
    setErrors({})
    setSuccess(false)
    setData(null)
  }, [])

  return { submit, loading, error, errors, data, success, reset }
}
