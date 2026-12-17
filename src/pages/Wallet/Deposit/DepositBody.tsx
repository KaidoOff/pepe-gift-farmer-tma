import { useSettings } from '@/entities/settings/useSettings'
import { TButton } from '@/shared/ui/TButton/TButton'
import { useTranslation } from 'react-i18next'

interface Props {
    disabled: boolean
    onSubmit: () => void
}

export const DepositBody = ({ disabled, onSubmit }: Props) => {
    const { t } = useTranslation()

    return (
        <div>
            <TButton
                style={{ width: '100%' }}
                disabled={disabled}
                onClick={onSubmit}
            >
                {t('wallet.deposit.submit')}
            </TButton>
        </div>
    )
}

export const DepositList = () => {
    const { t } = useTranslation()
    const settings = useSettings()
    const MIN_DEPOSIT = settings?.min_deposit_amount

    const conditions = [
        t('wallet.deposit.conditions_list.min', { min: MIN_DEPOSIT }),
        t('wallet.deposit.conditions_list.hours'),
        t('wallet.deposit.conditions_list.rate')
    ]

    return (
        <>
            <h3 style={{ marginTop: 20, fontSize: '16px' }}>
                {t('wallet.deposit.conditions_title')}
            </h3>

            <ul style={{ paddingLeft: 20, lineHeight: 1.5, fontSize: '12px' }}>
                {conditions.map((c, i) => (
                    <li key={i}>{c}</li>
                ))}
            </ul>
        </>
    )
}