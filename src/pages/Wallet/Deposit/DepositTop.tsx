import { AppHeader } from '@/shared/ui/AppHeader/AppHeader'
import { TAmountInput } from '@/shared/ui/Input/TAmountInput'
import type { Currency } from '../types/types'
import { useEffect } from 'react'
import { useLayout } from '../../../widgets/layout/context/LayoutContext'
import { useTranslation } from 'react-i18next'


interface Props {
    balance: number
    amount: string
    setAmount: (v: string) => void
    currency: Currency
    setCurrency: (v: Currency) => void
    error: string
    setTouched: (v: boolean) => void
    minAmount: string
}

export const DepositTopContent = ({
    balance,
    amount,
    setAmount,
    currency,
    setCurrency,
    error,
    setTouched,
    minAmount
}: Props) => {

    const { setNavHidden } = useLayout()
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
            title={t('wallet.deposit.title')}
            showTitle
            showBalance
            showLanguage
            showLevel={false}
        />

        <div style={{ marginTop: 20 }}>
            <TAmountInput
            value={amount}
            onChange={(v) => {
                setTouched(true)
                setAmount(v)
            }}
            balance={balance}
            placeholder={minAmount}
            error={!!error}
            errorText={error}
            currency={currency === 'usdt' ? 'USDT' : 'TON'}
            />
        </div>

        {/* Вкладки */}
        <div style={{
            marginTop: 16,
            display: 'flex',
            background: '#2A2F45',
            borderRadius: 32,
            padding: 4
        }}>
            {(['usdt', 'ton'] as Currency[]).map(cur => (
            <div
                key={cur}
                onClick={() => setCurrency(cur)}
                style={{
                flex: 1,
                textAlign: 'center',
                padding: '8px 0',
                borderRadius: 32,
                cursor: 'pointer',
                textTransform: 'uppercase',
                background: currency === cur ? 'rgba(255, 255, 255, 0.27)' : 'transparent'
                }}
            >
                {cur}
            </div>
            ))}
        </div>
        </>
    )
}