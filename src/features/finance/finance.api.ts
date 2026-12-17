import { apiClient } from '@/shared/api/apiClient'

export const financeApi = {

    getBalance: () =>
        apiClient('/api/finance/balance'),

    canWithdraw: () =>
        apiClient('/api/finance/can-withdraw'),

    withdraw: (amount_cents: number) =>
        apiClient('/api/finance/withdraw', {
            method: 'POST',
            body: JSON.stringify({ amount_cents }),
        }),

    transactions: (page = 1) =>
        apiClient(`/api/finance/transactions?page=${page}&per_page=20`),

    tonDeposit: (amount: number, currency: string) =>
        apiClient('/api/finance/ton-deposit', {
            method: 'POST',
            body: JSON.stringify({ amount, currency }),
        }),

    buyLevel: (payment_method: string, levels: number) =>
        apiClient('/api/finance/buy-level', {
            method: 'POST',
            body: JSON.stringify({ payment_method, levels }),
        }),

    referrals: (page = 1, per_page = 20) =>
        apiClient(`/api/finance/referrals?page=${page}&per_page=${per_page}`)
}