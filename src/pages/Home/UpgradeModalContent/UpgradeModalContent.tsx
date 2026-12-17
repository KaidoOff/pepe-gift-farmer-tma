import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useModal } from '../../../shared/hooks/use-modal/useModal'
import { useToast } from '../../../shared/hooks/use-toast/useToast'
import { TButton } from '../../../shared/ui/TButton/TButton'
import styles from './UpgradeModalContent.module.scss'
import { financeApi } from '../../../features/finance/finance.api'
import { useAutoTranslate } from '../../../shared/hooks/use-auto-translate/useAutoTranslate'
import { queryClient } from '../../../shared/api/queryClient'
import { toastService } from '../../../app/services/toast.service'
import { openTelegramLink } from '@tma.js/sdk'
import { useUser } from '../../../entities/user/useUser'
import { userApi } from '@/entities/user/user.api'

type Currency = 'usdt' | 'stars'

interface Props {
    multiplier: number
    currency: Currency
    price: number
    starsPrice: number
    income: number
    startLevel: number
    onSuccess: () => void
}

export const UpgradeModalContent = ({
    multiplier,
    currency,
    price,
    starsPrice,
    income,
    startLevel,
    onSuccess,
}: Props) => {
    const { toast } = useToast()
    const { translate } = useAutoTranslate()
    const { t } = useTranslation()
    const { user } = useUser()

    const { closeModal } = useModal()

    const [loading, setLoading] = useState(false)

    const cost =
        currency === 'usdt'
            ? `${price} usdt`
            : `${starsPrice} ⭐`

    const handleUpgrade = async () => {
        if (loading) return

        console.log(startLevel)

        setLoading(true)

        const loadingToast = toast({
            message: t('home.starsToast'),
            type: 'loading',
        })

        try {
            const res = await financeApi.buyLevel(
                currency === 'usdt' ? 'balance' : 'stars',
                multiplier
            )

            toastService.close(loadingToast)

            if (currency === 'stars') {

                toast({
                    message: t('home.starsMessage'),
                    type: 'info',
                })


                const url = res?.data?.invoice_url
                if (url) openTelegramLink(url)

                const startTime = Date.now()

                const maxTime = 3 * 60 * 1000
                const interval = 5000

                const checkPayment = async () => {
                    try {
                        const freshUser = await userApi.me();
                        const newLevel = freshUser.data.user.plush_level;


                        if (newLevel > startLevel) {

                            queryClient.setQueryData(['user'], freshUser.data.user)
                            onSuccess()
                            setLoading(false)
                            return
                        }

                        if (Date.now() - startTime < maxTime) {
                            setTimeout(checkPayment, interval)
                        } else {
                            setLoading(false)
                        }

                    } catch {

                        if (Date.now() - startTime < maxTime) {
                            setTimeout(checkPayment, interval)
                        } else {
                            setLoading(false)
                        }

                    }
                }

                setTimeout(checkPayment, interval)

            }
            else {
                /* const freshTransactions = await financeApi.transactions();
                queryClient.setQueryData(['transactions'], freshTransactions.data.transactions) */
                await queryClient.invalidateQueries({ queryKey: ['transactions'] })
                onSuccess()
                setLoading(false)

            }

        } catch (error: any) {

            toastService.close(loadingToast)

            const message =
                error?.response?.data?.message ||
                error?.response?.data?.error ||
                error?.message

            const translated = await translate(message)

            toast({
                message: translated,
                type: 'error',
            })

            setLoading(false)

        }
    }

    return (
        <div className={styles.modal}>

            <h3 className={styles.title}>
                {t('home.upgrade')}?
            </h3>

            <h5 className={styles.subtitle}>
                {t('home.upgrade_confirm')}
            </h5>

            <div className={styles.block}>

                <div className={styles.fromTo}>

                    <p>
                        1 {t('home.level_singular')}
                    </p>

                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M7.5 12L16.5 12" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                        <path d="M13 8.5L16.5 12L13 15.5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>

                    <p style={{ color: '#06CF17' }}>
                        {multiplier}{' '}
                        {multiplier === 1
                            ? t('home.level_singular')
                            : t('home.level_plural')}
                    </p>

                </div>

                <span>
                    {t('home.income_label')}:{' '}
                    <span>+{income.toFixed(2)} $</span>
                </span>

            </div>

            <div className={styles.cost}>
                {t('home.cost')}:{' '}
                <span style={{ textTransform: 'uppercase' }}>
                    {cost}
                </span>
            </div>

            <TButton
                onClick={handleUpgrade}
                loading={loading}
            >
                {t('home.upgrade')}
            </TButton>

            <TButton
                variant="secondary"
                appearance="outline"
                onClick={async()=>{
                    closeModal()
                    queryClient.getQueryData<any>(['user'])

                    /* queryClient.setQueryData(['user'], (old: any) => {
                        if (!old) return old

                        return {
                            ...old,
                            plush_level: old.plush_level + multiplier,
                            balance:
                                currency === 'usdt'
                                    ? old.balance - price
                                    : old.balance,
                        }
                    }) */
                   
                }}
                /* disabled={loading} */
            >
                {t('home.close')}
            </TButton>

        </div>
    )
}
