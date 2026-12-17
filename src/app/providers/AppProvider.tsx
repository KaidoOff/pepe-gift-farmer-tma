import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from '@/shared/api/queryClient'
import { ReactNode } from 'react'
import { Toast } from '@/widgets/toast/Toast'
import { WalletProvider } from './WalletProvider'
import { TonProvider } from './TonConnectProvider'

export const AppProvider = ({ children }: { children: ReactNode }) => {
    return (
        <QueryClientProvider client={queryClient}>

            <TonProvider>
                <WalletProvider>
                    {children}
                </WalletProvider>
            </TonProvider>

            <Toast />
            
        </QueryClientProvider>
    )
}