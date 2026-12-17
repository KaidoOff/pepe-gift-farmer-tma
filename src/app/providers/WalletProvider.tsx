import { createContext, useContext, useState, useEffect } from 'react'
import { useToast } from '../../shared/hooks/use-toast/useToast'
import { useTonWallet, toUserFriendlyAddress, TonConnectUI } from '@tonconnect/ui-react'
import { useTranslation } from 'react-i18next'
import { useWalletConnect } from '../../shared/hooks/use-wallet-connect/useWalletConnect'
import { userApi } from '@/entities/user/user.api'
import { queryClient } from '@/shared/api/queryClient'

interface WalletContextValue {
    walletAddress: string | null
    connect: (address: string) => void
    disconnect: () => void
}

const WalletContext = createContext<WalletContextValue | null>(null)

export const WalletProvider = ({ children }: { children: React.ReactNode }) => {

    const wallet = useTonWallet()
    const [walletAddress, setWalletAddress] = useState<string | null>(null)
    const { toast } = useToast()
    const { t, i18n } = useTranslation()

    const {disconnectWallet} = useWalletConnect()

    useEffect(() => {/*  */

        if (!wallet) {
            setWalletAddress(null)
            sessionStorage.removeItem('wallet')
            return
        }

        const friendly = toUserFriendlyAddress(wallet.account.address)

        setWalletAddress(friendly)
        sessionStorage.setItem('wallet', friendly)

    }, [wallet, t, i18n])

    const connect = (address: string) => {
        setWalletAddress(address)
        sessionStorage.setItem('wallet', address)

        toast({
            message: t('wallet.main.toast_connect'),
            type: 'success',
        })
    }

    const disconnect = async () => {
        sessionStorage.removeItem('wallet')
        setWalletAddress(null)
        disconnectWallet();

        const freshUser = await userApi.me()
        queryClient.setQueryData(['user'], freshUser.data.user)


        toast({
            message: t('wallet.main.toast_disconnect'),
            type: 'message',
        })
    }

    return (
        <WalletContext.Provider
            value={{ walletAddress, connect, disconnect }}
        >
            {children}
        </WalletContext.Provider>
    )
}

export const useWallet = () => {
    const ctx = useContext(WalletContext)
    if (!ctx) throw new Error('useWallet must be used inside WalletProvider')
    return ctx
}