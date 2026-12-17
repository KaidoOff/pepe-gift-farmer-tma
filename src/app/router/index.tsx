import { createBrowserRouter } from 'react-router-dom'
import { AppLayout } from '@/widgets/layout/AppLayout'
import { HomePage } from '@/pages/Home/Home'
import { FriendsPage } from '@/pages/Friends/Friends'
import { WalletPage } from '@/pages/Wallet/Wallet'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'friends',
        element: <FriendsPage />,
      },
      {
        path: 'wallet',
        element: <WalletPage />,
      },
    ],
  },
])

