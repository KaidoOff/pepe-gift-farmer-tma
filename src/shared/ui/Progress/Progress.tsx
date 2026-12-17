import { useEffect, useState, CSSProperties } from 'react'
import { motion, useAnimation } from 'framer-motion'
import styles from './Progress.module.scss'
import { useTranslation } from 'react-i18next'

type Props = {
    value?: number
    duration?: number
    autoStart?: boolean
    onComplete?: () => void
    renderLabel?: (progress: number, timeLeft?: number) => string
    className?: string 
    style?: CSSProperties 
    timeLeft?: number
}

export const Progress = ({
    value,
    duration,
    timeLeft,
    autoStart = true,
    onComplete,
    renderLabel,
    className = '',
    style
}: Props) => {

    const [progress, setProgress] = useState(value ?? 0)
    const controls = useAnimation()

    const { t } = useTranslation()

    useEffect(() => {
        if (duration && timeLeft !== undefined) {

            const newProgress = ((duration - timeLeft) / duration) * 100

            setProgress(newProgress)

            controls.start({
                width: `${newProgress}%`
            })
        }
    }, [timeLeft, duration])

    useEffect(() => {
        if (value !== undefined) {
            setProgress(value)

            controls.start({
                width: `${value}%`
            })
        }
    }, [value])

    const formatTime = (seconds: number) => {
        const hours = Math.floor(seconds / 3600)
        const minutes = Math.floor((seconds % 3600) / 60)
        const secs = seconds % 60

        return `${hours}:${minutes.toString().padStart(2,'0')}:${secs.toString().padStart(2,'0')}`
    }

    const defaultLabel = () =>
        duration
            ? `${formatTime(timeLeft ?? 0)} ${t('ui.Progress.reward')}`
            : `${Math.round(progress)}%`

    return (
        <div className={`${styles.wrapper} ${className}`} style={style}>
            <motion.div
                className={styles.bar}
                animate={controls}
                initial={{ width: '0%' }}
                transition={{ ease: 'linear', duration: 0.5 }}
            >
                <motion.div
                    className={styles.wave}
                    animate={{ backgroundPositionX: [0, 200] }}
                    transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                />
            </motion.div>

            <div className={styles.label}>
                {renderLabel ? renderLabel(progress, timeLeft) : defaultLabel()}
            </div>
        </div>
    )
}