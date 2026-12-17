import { RouterProvider } from 'react-router-dom'
import { router } from './router'
import { AppProvider } from './providers/AppProvider'
import { initTelegram } from '@/shared/lib/telegram'
import { useEffect } from 'react'
import { AppLayout } from '@/widgets/layout/AppLayout'
import { ModalProvider } from '@/app/providers/ModalProvider'

export const App = () => {
    useEffect(() => {
        initTelegram()
    }, [])

    return (
        <AppProvider>
            <ModalProvider>
                <RouterProvider router={router} />
            </ModalProvider>
        </AppProvider>
    )
}