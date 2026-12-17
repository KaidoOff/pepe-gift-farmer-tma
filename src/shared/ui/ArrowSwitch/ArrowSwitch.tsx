import styles from './ArrowSwitch.module.scss'
import cn from 'classnames'

type Props = {
  onPrev?: () => void
  onNext?: () => void
  hasPrev?: boolean
  hasNext?: boolean
  activePrev?: boolean
  activeNext?: boolean
  size?: number
}

export const ArrowSwitch = ({
    onPrev,
    onNext,
    hasPrev = false,
    hasNext = false,
    activePrev = false,
    activeNext = false,
    size = 48
}: Props) => {
    return (
        <div className={styles.wrapper}>
            <button
                style={{ width: size, height: size }}
                disabled={!hasPrev}
                onClick={onPrev}
                className={cn(styles.button, {
                [styles.active]: activePrev
                })}
            >
                ‹
            </button>

            <button
                style={{ width: size, height: size }}
                disabled={!hasNext}
                onClick={onNext}
                className={cn(styles.button, {
                [styles.active]: activeNext
                })}
            >
                ›
            </button>
        </div>
    )
}