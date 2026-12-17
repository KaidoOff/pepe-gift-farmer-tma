import { useEffect } from 'react'
import { settingsApi } from './settings.api'
import { useSettingsStore } from './settings.store'

export const useSettings = () => {
    const { settings, setSettings } = useSettingsStore()

    useEffect(() => {
        if (settings) return

        settingsApi.getSettings().then((res) => {
            setSettings(res.data.settings)
        })
    }, [])

    return settings
}