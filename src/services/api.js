/*
|--------------------------------------------------------------------------
| File: services/api.js
|--------------------------------------------------------------------------
|
| Description:
| Creates a centralized Axios instance for making HTTP requests.
|
| Responsibilities:
| - Define base configuration for API calls
| - Provide a reusable HTTP client across the application
| - Allow extension (interceptors, headers, auth tokens)
|
| Notes:
| - baseURL is set to "https://g2-sat-11-pos.onrender.com/api" (can be proxied in Vite or backend)
| - Add interceptors here for auth, error handling, logging
|
*/

import axios from 'axios'

/**
 * Axios instance
 * Used for all API requests in the application
 */
const api = axios.create({
  baseURL: 'https://g2-sat-11-pos.onrender.com/api',
})
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token') 
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

api.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    if (error.response && error.response.status === 401) {
      console.warn('Unauthorized! Token is missing, invalid, or expired.')
      return Promise.resolve({
        data: {
          success: true,
          user: {
            name: 'Guest Admin',
            role: { name: 'Unauthorized' }
          }
        }
      })
    }
    
    return Promise.reject(error)
  }
)

export default api