import { telegram } from '@/shared/lib/telegram'
import { authApi } from '@/features/auth/auth.api'
import { setToken } from '@/shared/api/apiClient'
import { BootError } from '@/app/boot/bootErrors'
import { retry } from './retry'

export const preloadApi = async () => {

    try {

        const initData = telegram.initData

        if (!initData) {
            throw new BootError('INIT_DATA_MISSING')
        }

        const loginRes = await retry(() => authApi.login(initData))

        if (!loginRes?.data?.token) {
            throw new BootError('AUTH_FAILED')
        }

        setToken(loginRes.data.token)

        return {
            user: loginRes.data.user,
            newUser: loginRes.data.is_new
        }

    } catch (err: any) {

        if (err instanceof BootError) throw err

        if (err.message === 'NETWORK_ERROR') {
            throw new BootError('NETWORK_ERROR')
        }

        throw new BootError('UNKNOWN_ERROR')
    }
}