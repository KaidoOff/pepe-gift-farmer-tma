import { useEffect, useMemo, useState } from 'react'
import { useLayout } from '@/widgets/layout/context/LayoutContext'
import styles from './Home.module.scss'
import { TButton } from '@/shared/ui/TButton/TButton'
import { Progress } from '@/shared/ui/Progress/Progress'
import Background from '@/assets/images/home/home-bg.png'
import { useToast } from '@/shared/hooks/use-toast/useToast'
import { Tabs } from '@/shared/ui/Tabs/Tabs'
import { useModal } from '@/shared/hooks/use-modal/useModal'
import { UpgradeModalContent } from './UpgradeModalContent/UpgradeModalContent'
import { AppHeader } from '../../shared/ui/AppHeader/AppHeader'
import { AnimatePresence, motion } from 'framer-motion'
import { pageTransition } from '@/shared/animation/page'
import { bottomFade } from '../../shared/animation/fade'
import { useTranslation } from 'react-i18next'
import { useUser } from '../../entities/user/useUser'
import { useSettings } from '../../entities/settings/useSettings'
import { queryClient } from '../../shared/api/queryClient'

import Question from '@/assets/images/question-circle.svg'
import { Tooltip } from '@/shared/ui/Tooltip/Tooltip'
import { userApi } from '@/entities/user/user.api'

type Currency = 'usdt' | 'stars'

export const HomePage = () => {
    const { setBottomContent, setTopContent } = useLayout()
    const { toast } = useToast()
    const { openModal, closeModal } = useModal()

    const { t, i18n } = useTranslation()
    const { user } = useUser()
    const settings = useSettings()

    const getSecondsToNextUTC = () => {
        const now = new Date()
        const nextUTC = new Date(
            Date.UTC(
                now.getUTCFullYear(),
                now.getUTCMonth(),
                now.getUTCDate() + 1,
                0,
                0,
                0
            )
        )
        return Math.floor((nextUTC.getTime() - now.getTime()) / 1000)
    }

    const totalDuration = 86400

    const [nextUTC] = useState(() => {
        const now = new Date()
        return new Date(
            Date.UTC(
            now.getUTCFullYear(),
            now.getUTCMonth(),
            now.getUTCDate() + 1,
            0,0,0
            )
        ).getTime()
        })

        const [timeLeft, setTimeLeft] = useState(
        Math.floor((nextUTC - Date.now()) / 1000)
        )

        useEffect(() => {
        const interval = setInterval(() => {
            setTimeLeft(Math.floor((nextUTC - Date.now()) / 1000))
        }, 1000)

        return () => clearInterval(interval)
}, [nextUTC])

    const [multipliers, setMultipliers] = useState<number[]>([1])

    useEffect(() => {
        if (!user?.income_multipliers) return

        const next = Object.keys(user.income_multipliers).map((key) =>
            Number(key.replace('x', ''))
        )

        setMultipliers(next)

    }, [user?.income_multipliers])

    const [multiplier, setMultiplier] = useState(1)

    const incomePerLevel = (settings?.daily_rate_per_level_cents ?? 0) / 100

    const totalIncome = useMemo(() => {
        return multiplier * incomePerLevel
    }, [multiplier, incomePerLevel])

    const price = useMemo(() => {
        if (!settings) return 0
        return (multiplier * Number(settings.level_price_usdt_cents)) / 100
    }, [multiplier, settings])

    const starsPrice = useMemo(() => {
        if (!settings) return 0
        return multiplier * Number(settings.level_price_stars)
    }, [multiplier, settings])

    const lvl = user?.plush_level ?? 0

    const dailyIncome = useMemo(() => {
        if (!settings) return 0
        return lvl * (Number(settings.daily_rate_per_level_cents) / 100)
    }, [lvl, settings])

    const handleUpgrade = (currency: Currency) => {
        openModal({
            disableBackdropClose: true,
            content: (
                <UpgradeModalContent
                    multiplier={multiplier}
                    currency={currency}
                    price={price}
                    starsPrice={starsPrice}
                    income={totalIncome}
                    startLevel={user.plush_level}
                    onSuccess={async() => {
                        /* const prevUser = queryClient.getQueryData<any>(['user'])

                        queryClient.setQueryData(['user'], (old: any) => {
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

                        toast({
                            message: t('home.upgrade_success', {
                                level: user.plush_level + multiplier,
                            }),
                            type: 'success',
                        })

                        /* await userApi.me(); */
                        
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
                        /* await queryClient.invalidateQueries({ queryKey: ['user'] }) */
                        /* await queryClient.invalidateQueries({ queryKey: ['user'] }) */

                        const freshUser = await userApi.me();
                        queryClient.setQueryData(['user'], freshUser.data.user)

                        closeModal()
                        
                        
                    }}
                />
            ),
        })
    }

    useEffect(() => {
  setTopContent(null)
  return () => setTopContent(null)
}, [])

    useEffect(() => {
        setTopContent(null)
        setBottomContent(
            <AnimatePresence mode="wait">
                <motion.div
                    variants={bottomFade}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.2 }}
                    className={styles.bottomContent}
                >
                    <div className={styles.UpgradeIncome}>
                        <p className={styles.lvl}>
                            <span>{t('home.upgrade')}:</span>{' '} 
                            <span> {multiplier}{' '} {multiplier === 1 ? t('home.level_singular') : t('home.level_plural')} 
                                <Tooltip content={t('home.tooltip')}> <img src={Question} style={{paddingRight: '4px'}} alt="" /> </Tooltip> 
                            </span>
                        </p>

                        <p className={styles.income}>
                            <span>{t('home.income_label')}:</span>{' '}
                            <span>+{totalIncome.toFixed(2)} $</span>
                        </p>
                    </div>

                    <Tabs
                        items={multipliers.map((x) => ({
                            label: `x${x}`,
                            value: x,
                        }))}
                        value={multiplier}
                        onChange={setMultiplier}
                    />

                    <div className={styles.HomeButtons}>
                        <TButton
                            appearance="outline"
                            style={{ height: '44px' }}
                            onClick={() => handleUpgrade('usdt')}
                        >
                            {price} $
                        </TButton>

                        <TButton
                            variant="secondary"
                            appearance="outline"
                            style={{ height: '44px' }}
                            onClick={() => handleUpgrade('stars')}
                        >
                            {starsPrice} ⭐
                        </TButton>
                    </div>
                </motion.div>
            </AnimatePresence>
        )

        return () => setBottomContent(null)
    }, [multiplier, multipliers, i18n.language, settings, user])

    return (
        <div className={styles.HomeBody}>
            <div className={styles.HomeBackground}>
                <img src={Background} alt="" />
            </div>

            <motion.div
                className={styles.wrapper}
                variants={pageTransition}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.25 }}
            >
                <div className={styles.info}>
                    <AppHeader showLevel showBalance showLanguage />

                    <div className={styles.income}>
                        <div style={{ width: '100%', marginTop: '4px' }}>
                            <Progress
                                duration={totalDuration}
                                timeLeft={timeLeft}
                                style={{ width: '100%' }}
                                renderLabel={(progress, timeLeft) => {
                                    if (!timeLeft) return ''

                                    const hours = Math.floor(timeLeft / 3600)
                                    const minutes = Math.floor((timeLeft % 3600) / 60)
                                    const seconds = timeLeft % 60

                                    return `${hours}:${minutes}:${seconds}`
                                }}
                            />
                        </div>

                        <p>+{dailyIncome.toFixed(2)} $</p>
                        <span>{t('home.per_day')}</span>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}