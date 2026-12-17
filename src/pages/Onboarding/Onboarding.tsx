import { useState, useRef, useEffect } from 'react'
import Lottie, { type LottieRefCurrentProps } from 'lottie-react'
import { motion, AnimatePresence } from 'framer-motion'
import chestAnimation from '@/assets/animations/chestOpen.json'
import chestStatic from '@/assets/images/chestStatic.png'
import styles from './Onboarding.module.scss'
import { useLayout } from '../../widgets/layout/context/LayoutContext'
import { TButton } from '../../shared/ui/TButton/TButton'
import { bottomFade } from '../../shared/animation/fade'
import { useTranslation } from 'react-i18next'

type Step = 'intro' | 'animation' | 'result'

export const OnboardingFlow = ({ onFinish }: { onFinish: () => void }) => {
    const [step, setStep] = useState<Step>('intro')
    const [blink, setBlink] = useState(true) 
    const lottieRef = useRef<LottieRefCurrentProps>(null)
    const { setNavHidden, setBottomContent, setTopContent } = useLayout()

    const { t } = useTranslation()


    useEffect(() => {
        setNavHidden(true)
    }, [])

    useEffect(() => {
        if (step === 'result') {
            setBottomContent(
                <AnimatePresence mode="wait">
                <motion.div
                    variants={bottomFade}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{ duration: 0.2 }}
                    className={styles.resultContent}
                >
                    <h2>{t('onboarding.result_title')}</h2>
                    <p>{t('onboarding.result_subtitle')}</p>

                    <TButton
                        appearance='outline'
                        className={styles.cta}
                        onClick={(e) => {
                            e.stopPropagation()
                            onFinish()
                        }}
                        style={{width: '100%'}}
                    >
                        {t('onboarding.cta')}
                    </TButton>
                </motion.div>
            </AnimatePresence>
            )
        } else {
            setBottomContent(null)
        }
    }, [step])

    useEffect(() => {
        return () => {
            setTopContent(null)
            setBottomContent(null)
        }
    }, [])

    useEffect(() => {
        if (step === 'intro') {
            const interval = setInterval(() => {
                setBlink(prev => !prev)
            }, 600)
            return () => clearInterval(interval)
        }
    }, [step])

    const startAnimation = () => {
        if (step !== 'intro') return
        const anim = lottieRef.current
        if (!anim) return

        setStep('animation')
        anim.play()
    }

    const handleComplete = () => {
        const anim = lottieRef.current
        if (!anim) return

        const total = anim.getDuration(true)
        anim.goToAndStop(total - 2, true)
        setStep('result')
    }

    return (
        <div className={styles.wrapper} onClick={startAnimation}>
            <AnimatePresence mode="wait">
                {(step === 'intro' || step === 'animation') && (
                    <motion.div
                        key="chest"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className={styles.fullscreen}
                    >
                        <Lottie
                            lottieRef={lottieRef}
                            animationData={chestAnimation}
                            autoplay={false}
                            loop={false}
                            onComplete={handleComplete}
                            className={styles.fullscreen}
                            rendererSettings={{ preserveAspectRatio: 'xMidYMid slice' }}
                        />

                        {step === 'intro' && (
                            <motion.div
                                className={styles.introContent}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                            >
                                <h2>{t('onboarding.intro_title')}</h2>
                                <p>{t('onboarding.intro_subtitle')}</p>
                            </motion.div>
                        )}
                    </motion.div>
                )}

                {step === 'result' && (
                    <motion.div
                        key="result"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className={styles.fullscreen}
                    >
                        <img src={chestStatic} className={styles.staticImg} />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}