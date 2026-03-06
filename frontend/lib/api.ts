/**
 * API Service Layer
 *
 * This module provides a clean interface for communicating with the Laravel backend.
 * It handles:
 * - Request/response formatting
 * - Error handling
 * - Authentication headers
 * - Base URL configuration
 */

import axios, { AxiosInstance, AxiosError } from 'axios'

// API Response type for better type safety
export interface ApiResponse<T = any> {
  data?: T
  message?: string
  error?: string
  errors?: Record<string, string[]>
}

// Create axios instance with default config
const apiClient: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  withCredentials: true, // Important for CSRF cookies
})

// Request interceptor - add auth token if available
apiClient.interceptors.request.use(
  (config) => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor - handle errors globally
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiResponse>) => {
    // Handle different error types
    if (error.response) {
      // Server responded with error status
      console.error('API Error:', error.response.data)

      // Handle 401 - unauthorized (redirect to login)
      if (error.response.status === 401) {
        if (typeof window !== 'undefined') {
          localStorage.removeItem('token')
          window.location.href = '/login'
        }
      }
    } else if (error.request) {
      // Request made but no response
      console.error('Network Error:', error.message)
    } else {
      // Something else happened
      console.error('Error:', error.message)
    }

    return Promise.reject(error)
  }
)

/**
 * API Service class with common HTTP methods
 */
class ApiService {
  /**
   * GET request
   */
  async get<T = any>(url: string, params?: any): Promise<T> {
    const response = await apiClient.get<T>(url, { params })
    return response.data
  }

  /**
   * POST request
   */
  async post<T = any>(url: string, data?: any): Promise<T> {
    const config = data instanceof FormData
        ? { headers: { 'Content-Type': undefined } } // let axios set boundary automatically
        : undefined
    const response = await apiClient.post<T>(url, data, config)
    return response.data
  }
  // async post<T = any>(url: string, data?: any): Promise<T> {
  //   const response = await apiClient.post<T>(url, data)
  //   return response.data
  // }

  /**
   * PUT request
   */
  async put<T = any>(url: string, data?: any): Promise<T> {
    const config = data instanceof FormData ? {} : undefined
    const response = await apiClient.put<T>(url, data, config)
    return response.data
  }

  /**
   * PATCH request
   */
  async patch<T = any>(url: string, data?: any): Promise<T> {
    const response = await apiClient.patch<T>(url, data)
    return response.data
  }

  /**
   * DELETE request
   */
  async delete<T = any>(url: string): Promise<T> {
    const response = await apiClient.delete<T>(url)
    return response.data
  }

  /**
   * Set authentication token
   */
  setAuthToken(token: string): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', token)
    }
  }

  /**
   * Remove authentication token
   */
  removeAuthToken(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token')
    }
  }
}

// Export singleton instance
export const api = new ApiService()

// Export axios instance for advanced usage
export default apiClient
