import { useQuery } from '@tanstack/react-query'
import { financeApi } from './finance.api'

export const useTransactions = (page = 1) => {

    const formatDate = (date: string) => {
        const d = new Date(date)

        const day = String(d.getDate()).padStart(2, '0')
        const month = String(d.getMonth() + 1).padStart(2, '0')
        const hours = String(d.getHours()).padStart(2, '0')
        const minutes = String(d.getMinutes()).padStart(2, '0')

        return `${day}.${month}, ${hours}:${minutes}`
    }

    

    return useQuery({
        queryKey: ['transactions', page],
        queryFn: async () => {

            const res = await financeApi.transactions(page)

            return res.data.transactions.map((tx: any) => {
                const isDeposit =
                    tx.type.includes('deposit') || tx.type === 'income';

                return {
                    id: tx.id,
                    type: isDeposit ? 'deposit' : 'withdraw',
                    amount: Number(tx.amount_cents) / 100,
                    currency: tx.currency,
                    status:
                    tx.status === 'completed'
                        ? 'success'
                        : tx.status === 'pending'
                        ? 'pending'
                        : 'failed',
                    date: formatDate(tx.created_at),
                }
            })
        }
    })
}