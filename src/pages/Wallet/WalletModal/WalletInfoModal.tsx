import { TButton } from '@/shared/ui/TButton/TButton'
import { useWallet } from '@/app/providers/WalletProvider'
import IconWallet from '@/assets/images/wallet.svg'
import { useTranslation } from 'react-i18next'
import { authApi } from '../../../features/auth/auth.api'
import { useWalletConnect } from '../../../shared/hooks/use-wallet-connect/useWalletConnect'

interface Props {
    onClose: () => void
}

export const WalletInfoModal = ({ onClose }: Props) => {
    const { walletAddress, disconnect } = useWallet()
    const { t } = useTranslation()
    const handleDisconnect = async () => {

        await authApi.attachWallet(null)

        disconnect()

        onClose()
    }

    return (
        <div style={{display: 'flex', flexDirection: 'column', gap: '12px'}}>
            <h3>{t('wallet.info_modal.title')}</h3>

            <TButton 
                variant="secondary" 
                disabled 
                style={{
                    justifyContent: 'start',
                    margin: '16px 0px',
                }}
            >
                <div style={{
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'start',
                    flexDirection: 'row', 
                    fontSize: '12px', 
                    fontWeight: '600',
                    gap: '8px'
                }}><img src={IconWallet} alt="" /> <span style={{textAlign: 'left'}}>{walletAddress.slice(0, 12) + '...' + walletAddress.slice(-12)}</span></div>
            </TButton>

            <TButton appearance="outline" variant="secondary" style={{borderColor: '#1C56F7'}} onClick={handleDisconnect}>
                {t('wallet.info_modal.disconnect')}
            </TButton>
            
            <TButton appearance="outline" variant="secondary" onClick={onClose}>
                {t('wallet.info_modal.close')}
            </TButton>
        </div>
    )
}