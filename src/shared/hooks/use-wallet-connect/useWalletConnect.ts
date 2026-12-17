import { useTonConnectUI, toUserFriendlyAddress } from '@tonconnect/ui-react'
import { authApi } from '@/features/auth/auth.api'
import { userApi } from '@/entities/user/user.api'
import { queryClient } from '@/shared/api/queryClient'

export const useWalletConnect = () => {

    const [tonConnectUI] = useTonConnectUI()

    const connectWallet = async () => {

        const wallet = await tonConnectUI.connectWallet()

        if (!wallet) return null

        const rawAddress = wallet.account.address

        const friendlyAddress = toUserFriendlyAddress(rawAddress)

        await authApi.attachWallet(friendlyAddress)

        const freshUser = await userApi.me()
        queryClient.setQueryData(['user'], freshUser.data.user)

        return friendlyAddress
    }

    const disconnectWallet = async () => {
        await tonConnectUI.disconnect()

        const freshUser = await userApi.me()
        queryClient.setQueryData(['user'], freshUser.data.user)
    }

    return {
        connectWallet,
        disconnectWallet
    }
}