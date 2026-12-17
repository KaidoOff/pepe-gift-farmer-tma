import { useCallback } from 'react'
import i18n from '../../i18n/i18n'

export const useAutoTranslate = () => {

    const translate = useCallback(async (text: string) => {

        const lang = i18n.language

        if (lang === 'ru') return text

        try {

            const res = await fetch(
                `https://translate.googleapis.com/translate_a/single?client=gtx&sl=ru&tl=en&dt=t&q=${encodeURIComponent(text)}`
            )

            const data = await res.json()

            return data?.[0]?.[0]?.[0] || text

        } catch {
            return text
        }

    }, [])

    return { translate }
}