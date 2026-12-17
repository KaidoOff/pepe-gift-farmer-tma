import { apiClient } from '@/shared/api/apiClient'

export const authApi = {

    login: (initData: string) =>
        apiClient('/api/auth/login', {
            method: 'POST',
            body: JSON.stringify({ initData }),
        }),

    attachWallet: (wallet_address: string | null) =>
        apiClient('/api/auth/wallet', {
            method: 'POST',
            body: JSON.stringify({ wallet_address }),
        }),

}