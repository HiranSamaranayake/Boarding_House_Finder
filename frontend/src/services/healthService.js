import apiClient from './apiClient'

export function getApiHealth() {
  return apiClient.get('/health')
}
