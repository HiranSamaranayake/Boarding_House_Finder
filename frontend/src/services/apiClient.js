import axios from 'axios'

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
})

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('stayfinder_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  // Let Axios set multipart/form-data with boundary automatically for FormData uploads
  if (config.data instanceof FormData) {
    delete config.headers['Content-Type']
  }

  return config
})

apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const apiError = error.response?.data
    const normalizedError = {
      status: error.response?.status ?? 0,
      message:
        apiError?.message ||
        error.message ||
        'An unexpected network error occurred.',
      fieldErrors: apiError?.fieldErrors || {},
    }
    return Promise.reject(normalizedError)
  }
)

export default apiClient
