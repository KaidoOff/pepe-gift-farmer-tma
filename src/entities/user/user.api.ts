import { apiClient } from '@/shared/api/apiClient'

export const userApi = {

    me: () =>
        apiClient('/api/auth/me'),

    updateProfile: (data: any) =>
        apiClient('/api/user/update', {
            method: 'POST',
            body: JSON.stringify(data),
        }),

}