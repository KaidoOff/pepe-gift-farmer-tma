import { TButton } from '@/shared/ui/TButton/TButton'
import { WalletInfoModal } from '../WalletModal/WalletInfoModal'
import IconWallet from '@/assets/images/wallet.svg'
import { useModal } from '../../../shared/hooks/use-modal/useModal'
import { useTranslation } from 'react-i18next'
import { useSettings } from '@/entities/settings/useSettings'

interface Props {
    disabled: boolean
    onSubmit: () => void,
    walletAddress: string,
    onConnect: () => void,
}

export const WithdrawBody = () => {
    const { t } = useTranslation()
    const settings = useSettings()

    const MIN_WITHDRAW = Number(settings?.min_withdraw_amount_cents ?? 0) / 100
    const HOURS = Number(settings?.min_withdraw_interval_hours ?? 0)

    const conditions = [
        t('wallet.withdraw.conditions_list.min', { min: MIN_WITHDRAW }),
        t('wallet.withdraw.conditions_list.hours', { hours: HOURS }),
        t('wallet.withdraw.conditions_list.rate')
    ]

    return (
        <>
            <h3 style={{ marginTop: 20, fontSize: '16px' }}>
                {t('wallet.withdraw.conditions_title')}
            </h3>

            <ul style={{ paddingLeft: 20, lineHeight: 1.5, fontSize: '12px' }}>
                {conditions.map((c, i) => (
                    <li key={i}>{c}</li>
                ))}
            </ul>
        </>
    )
}

export const WithdrawBottomContent = ({
  disabled,
  onSubmit,
  walletAddress,
  onConnect
}: Props) => {

    const { t } = useTranslation()
    
    return (
        <>
        {walletAddress ? (
            <TButton
                style={{ width: '100%', marginBottom: 20 }}
                disabled={disabled || !walletAddress}
                onClick={onSubmit}
            >
                {t('wallet.withdraw.submit')}
            </TButton>
        ) : (
            <TButton
                style={{ width: '100%', marginBottom: 20 }}
                onClick={onConnect}
            >
                {t('wallet.main.connect_wallet')}
            </TButton>
        )}
        </>
    )
}