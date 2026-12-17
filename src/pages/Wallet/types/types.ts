export type WalletMode = 'main' | 'deposit' | 'withdraw'

export type Currency = 'USDT' | 'TON'

export interface Transaction {
    id: number
    amount: number
    date: string
    status: 'success' | 'pending' | 'failed'
    type: 'deposit' | 'withdraw'
}