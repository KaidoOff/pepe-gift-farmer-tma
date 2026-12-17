import { apiClient } from '@/shared/api/apiClient'

export const settingsApi = {
    getSettings: () =>
        apiClient('/api/settings')
}