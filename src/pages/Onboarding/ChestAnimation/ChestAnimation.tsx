import { useState, useRef, useEffect } from 'react'
import Lottie, { type LottieRefCurrentProps } from 'lottie-react'
import chestAnimation from '@/assets/animations/chestOpen.json'
import styles from './ChestAnimation.module.scss'

export const ChestAnimation = ({
    onClickAfterAnimation,
}: {
    onClickAfterAnimation: () => void
}) => {
    const [animationFinished, setAnimationFinished] = useState(false)
    const lottieRef = useRef<LottieRefCurrentProps>(null)

    useEffect(() => {
        if (animationFinished && lottieRef.current) {
            const anim = lottieRef.current?.lottie
            if (anim) {
                const totalFrames = anim.totalFrames
                anim.goToAndStop(totalFrames, true)
            }
        }
    }, [animationFinished])

    return (
        <div
        className={styles.wrapper}
        onClick={() => {
            if (animationFinished) {
                onClickAfterAnimation()
            }
        }}
        >
            <Lottie
                lottieRef={lottieRef}
                animationData={chestAnimation}
                loop={false}
                autoplay
                rendererSettings={{
                    preserveAspectRatio: 'xMidYMid slice'
                }}
                onComplete={() => setAnimationFinished(true)}
                className={styles.lottie}
            />
        </div>
    )
}