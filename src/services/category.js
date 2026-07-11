import useFetch from '@/composables/useFetch'
import useAuthStore from '@/stores/auth.store'

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api'
const CATEGORY_API_URL = `${BASE_URL}/categories`

export function useCreateCategory() {
  const { data, loading, error, run } = useFetch(CATEGORY_API_URL)
  const { state } = useAuthStore()

  const createCategory = async (payload) => {
    if (!payload?.name) {
      error.value = new Error('Category name is required')
      return
    }

    const headers = { 'Content-Type': 'application/json' }
    const token = state.user?.token // adjust key name once you confirm what login() actually stores
    if (token) {
      headers['Authorization'] = `Bearer ${token}`
    }

    await run({
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
    })
    return data.value
  }

  return { data, loading, error, createCategory }
}