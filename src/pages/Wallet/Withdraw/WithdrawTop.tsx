import { useEffect } from 'react'
import { TAmountInput } from '@/shared/ui/Input/TAmountInput'
import { AppHeader } from '@/shared/ui/AppHeader/AppHeader'
import { useLayout } from '@/widgets/layout/context/LayoutContext'
import { WalletInfoModal } from '../WalletModal/WalletInfoModal'
import { useModal } from '../../../shared/hooks/use-modal/useModal'
import { TButton } from '../../../shared/ui/TButton/TButton'
import IconWallet from '@/assets/images/wallet.svg'
import { useTranslation } from 'react-i18next'

interface Props {
    balance: number
    withdrawAmount: string
    setWithdrawAmount: (v: string) => void
    withdrawError: string
    setTouched: (v: boolean) => void
    walletAddress: string,
    minAmount: string
}

export const WithdrawTopContent = ({
    balance,
    withdrawAmount,
    setWithdrawAmount,
    withdrawError,
    walletAddress,
    setTouched,
    minAmount
}: Props) => {

    const { setNavHidden } = useLayout()

    const { openModal, closeModal } = useModal()

    const { t } = useTranslation()

    useEffect(() => {
        const viewport = window.visualViewport
        if (!viewport) return

        const initialHeight = viewport.height

        const handleResize = () => {
        const heightDiff = initialHeight - viewport.height

        if (heightDiff > 150) {
            setNavHidden(true)
        } else {
            setNavHidden(false)
        }
        }

        viewport.addEventListener('resize', handleResize)

        return () => {
        viewport.removeEventListener('resize', handleResize)
        setNavHidden(false)
        }
    }, [])

    return (
        <>
        <AppHeader
            title={t('wallet.withdraw.title')}
            showTitle
            showBalance
            showLanguage
            showLevel={false}
        />

        <div style={{ marginTop: 20 }}>
            <TAmountInput
            value={withdrawAmount}
            onChange={(v) => {
                setTouched(true)
                setWithdrawAmount(v)
            }}
            balance={balance}
            placeholder={minAmount}
            error={!!withdrawError}
            errorText={withdrawError}
            />
        </div>

        {walletAddress && (
            <TButton
                variant="secondary"
                style={{
                    justifyContent: 'start',
                    /* margin: '16px 0', */
                    borderRadius: '32px'
                }}
                onClick={() => {
                    openModal({
                    content: (
                        <WalletInfoModal
                        onClose={() => closeModal()}
                        />
                    )
                    })
                }}
                >
                <div
                    style={{
                    display: 'flex',
                    alignItems: 'center',
                    fontSize: '12px',
                    fontWeight: 600,
                    gap: '8px'
                    }}
                >
                    <img
                    style={{ marginLeft: '10px' }}
                    src={IconWallet}
                    alt=""
                    />
                    <span style={{textAlign: 'left'}}>{walletAddress.slice(0, 12) + '...' + walletAddress.slice(-12)}</span>
                </div>
                </TButton>
            )}
        </>
    )
}