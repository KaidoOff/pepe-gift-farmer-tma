import { useEffect, useRef, type ReactNode } from 'react'
import styles from './TopBar.module.scss'
import clsx from 'clsx'

interface Props {
  content?: ReactNode
}

export const TopBar = ({ content }: Props) => {
    const isTelegram =
        typeof window !== 'undefined' &&
        (window as any).Telegram?.WebApp

    const telegram = isTelegram
        ? (window as any).Telegram.WebApp
        : null

    const isMobile =
        telegram?.platform === 'ios' ||
        telegram?.platform === 'android'

    if (!isMobile && !content) {
        return null
    }

    /* const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (!ref.current) return

        const updateHeight = () => {
            const height = ref.current!.offsetHeight
            document.documentElement.style.setProperty(
                '--topbar-height',
                `${height}px`
            )
        }

        updateHeight()

        const resizeObserver = new ResizeObserver(updateHeight)
        resizeObserver.observe(ref.current)

        return () => resizeObserver.disconnect()
    }, []) */

    return (
        <div
        className={clsx(
            styles.TopBar,
            (!isMobile && !content) && styles.noContent
        ) } 
        /* ref={ref} */
        >
        {isMobile && (
            <div className={styles.topBarAppName}>
            Gift Squad
            </div>
        )}
        {content}
        </div>
    )
}