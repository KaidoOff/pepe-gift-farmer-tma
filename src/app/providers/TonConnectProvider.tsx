import { TonConnectUIProvider } from '@tonconnect/ui-react'
import { ReactNode } from 'react'


export const TonProvider = ({ children }: { children: ReactNode }) => {

    const manifest = `https://front.giftsquad.xyz/tonconnect-manifest.json`

    return (
        <TonConnectUIProvider
            manifestUrl={manifest}
        >
            {children}
        </TonConnectUIProvider>
    )
}