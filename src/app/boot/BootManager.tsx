import { useEffect, useState, useRef } from 'react'
import Lottie, { type LottieRefCurrentProps } from 'lottie-react'
import { motion, AnimatePresence } from 'framer-motion'

import splashAnimation from '@/assets/animations/splashParticles.json'
import styles from './Boot.module.scss'

import { preloadAssets } from '@/shared/lib/preloadAssets'
import { preloadApi } from '../../shared/lib/preloadApi'

import { OnboardingFlow } from '@/pages/Onboarding/Onboarding'
import { useLayout } from '../../widgets/layout/context/LayoutContext'
import { useTranslation } from 'react-i18next'
import { useModal } from '../../shared/hooks/use-modal/useModal'
import type { BootError } from './bootErrors'
import { TButton } from '../../shared/ui/TButton/TButton'
import { queryClient } from '@/shared/api/queryClient'

type Stage = 'splash' | 'onboarding' | 'app' | 'error'

export const BootManager = ({ children }: { children: React.ReactNode }) => {

    const [stage, setStage] = useState<Stage>('splash')

    const [bootError, setBootError] = useState<BootError | null>(null)

    const [assetsLoaded, setAssetsLoaded] = useState(false)
    const [apiLoaded, setApiLoaded] = useState(false)

    const [newUser, setNewUser] = useState(false)
    const [isLevelOne, setIsLevelOne] = useState(false)
    const [userId, setUserId] = useState<number | null>(null)

    const [splashFinished, setSplashFinished] = useState(false)

    const [dots, setDots] = useState(0)

    const lottieRef = useRef<LottieRefCurrentProps>(null)

    const { setNavHidden } = useLayout()
    const { t } = useTranslation()

    const { openModal } = useModal()

    const errorModalShown = useRef(false)

    useEffect(() => {
        setNavHidden(stage !== 'app')
    }, [stage])

    useEffect(() => {

        const load = async () => {

            try {

                const [_, api] = await Promise.all([
                    preloadAssets(),
                    preloadApi()
                ])

                setNewUser(api.newUser)
                setIsLevelOne(api.user?.plush_level === 1)
                setUserId(api.user?.id ?? null)

                queryClient.setQueryData(['user'], api.user)

                setAssetsLoaded(true)
                setApiLoaded(true)

            } catch (err: any) {

                console.error('Boot preload failed', err)

                setBootError(err)
                setStage('error')
            }
        }

        load()

    }, [])

    useEffect(() => {

        const anim = lottieRef.current
        if (!anim) return

        const duration = anim.getDuration(false) * 1000

        const timer = setTimeout(() => {
            setSplashFinished(true)
        }, duration)

        return () => clearTimeout(timer)

    }, [])

    useEffect(() => {

        if (!assetsLoaded || !apiLoaded || !splashFinished || !userId) return

        const onboardingKey = `onboarding_seen_${userId}`

        localStorage.removeItem('onboarding_seen')

        const hasSeenOnboarding = localStorage.getItem(onboardingKey)

        if ((newUser || isLevelOne) && !hasSeenOnboarding) {
            setStage('onboarding')
        } else {
            setStage('app')
        }

    }, [assetsLoaded, apiLoaded, splashFinished, newUser, isLevelOne, userId])

    useEffect(() => {

        if (stage !== 'splash') return

        const interval = setInterval(() => {
            setDots(prev => (prev + 1) % 4)
        }, 500)

        return () => clearInterval(interval)

    }, [stage])

    useEffect(() => {

        if (stage !== 'error' || !bootError) return
        if (errorModalShown.current) return

        errorModalShown.current = true

        openModal({
            disableBackdropClose: true,
            onClose: () => location.reload(),
            content: (
                <div style={{ textAlign: 'center' }}>
                    <h3>{t(`boot.errors.${bootError.type}`)}</h3>

                    <TButton
                        appearance="outline"
                        onClick={() => location.reload()}
                        style={{ marginTop: 32 }}
                    >
                        {t('boot.actions.retry')}
                    </TButton>
                </div>
            )
        })

    }, [stage, bootError])

    return (
        <AnimatePresence mode="wait">

            {stage === 'splash' && (
                <div className={styles.wrapper}>
                    <motion.div
                        key="splash"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className={styles.fullscreen}
                    >

                        <div className={styles.content}>
                            <h2>{t('boot.loading')}{'.'.repeat(dots)}</h2>
                            <p>{t('boot.splash_subtitle')}</p>
                        </div>

                        <Lottie
                            lottieRef={lottieRef}
                            animationData={splashAnimation}
                            autoplay
                            loop={false}
                            rendererSettings={{ preserveAspectRatio: 'xMidYMid slice' }}
                            className={styles.lottie}
                        />

                    </motion.div>
                </div>
            )}

            {stage === 'onboarding' && userId && (
                <OnboardingFlow
                    onFinish={() => {
                        const onboardingKey = `onboarding_seen_${userId}`
                        localStorage.setItem(onboardingKey, '1')
                        setStage('app')
                    }}
                />
            )}

            {stage === 'app' && children}

        </AnimatePresence>
    )
}