export const fadeIn = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
}

export const bottomFade = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 },
}