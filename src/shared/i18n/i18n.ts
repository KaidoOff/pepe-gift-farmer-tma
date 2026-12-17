import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { en } from './locales/en'
import { ru } from './locales/ru'
import { telegram } from '@/shared/lib/telegram'

const STORAGE_KEY = 'app_language'

const getTelegramLanguage = (): 'ru' | 'en' => {
    const tgLang = telegram?.initDataUnsafe?.user?.language_code

    if (!tgLang) return 'en'

    if (tgLang.startsWith('ru')) return 'ru'
    if (tgLang.startsWith('en')) return 'en'

    return 'en'
}

const getInitialLanguage = (): 'ru' | 'en' => {

    if (typeof window === 'undefined') return 'en'

    const savedLang = localStorage.getItem(STORAGE_KEY)

    if (savedLang === 'ru' || savedLang === 'en') {
        return savedLang
    }

    const tgLang = getTelegramLanguage()

    localStorage.setItem(STORAGE_KEY, tgLang)

    return tgLang
}

i18n
.use(initReactI18next)
.init({
    resources: {
        en: { translation: en },
        ru: { translation: ru },
    },
    lng: getInitialLanguage(),
    fallbackLng: 'en',
    interpolation: {
        escapeValue: false,
    },
})

i18n.on('languageChanged', (lng) => {
    if (lng === 'ru' || lng === 'en') {
        localStorage.setItem(STORAGE_KEY, lng)
    }
})

export default i18n