import { init, viewport, backButton } from '@tma.js/sdk'

type DevTelegramMock = {
    initData: string
    initDataUnsafe: any
    themeParams: any
    ready: () => void
    expand: () => void
}

const isTelegram =
    typeof window !== 'undefined' &&
    (window as any).Telegram?.WebApp

const devMock: DevTelegramMock = {
    initData: '',
    initDataUnsafe: {
        user: {
            id: 999999,
            first_name: 'Dev',
            username: 'developer',
        },
    },
    themeParams: {
        bg_color: '#0f0f0f',
        text_color: '#ffffff',
    },
    ready: () => {},
    expand: () => {},
}

export const telegram = isTelegram
    ? (window as any).Telegram.WebApp
    : devMock

export const initTelegram = async () => {
    if (!isTelegram) return

    init()

    telegram.ready()

    if (viewport.mount.isAvailable()) {
        viewport.mount()
    }

    if (viewport.expand.isAvailable()) {
        viewport.expand()
    }

    backButton.mount()

    const isMobile =
        telegram.platform === 'ios' ||
        telegram.platform === 'android'

    if (isMobile && viewport.requestFullscreen.isAvailable()) {
        try {
            await viewport.requestFullscreen()
        } catch (err) {
            console.log('Fullscreen not allowed')
        }
    }

    try {
        if (viewport.lockOrientation?.isAvailable?.()) {
            await viewport.lockOrientation('portrait')
        } else if (screen.orientation?.lock) {
            await screen.orientation.lock('portrait')
        }
    } catch (err) {
        console.log('Orientation lock not supported')
    }

    telegram.expand()
}