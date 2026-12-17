import { create } from 'zustand'

interface Settings {
    ton_wallet_address: string
    min_deposit_amount: string
    daily_rate_per_level_cents: string
    level_price_usdt: string
    level_price_stars: string
    level_price_usdt_cents: string
}

interface SettingsStore {
    settings: Settings | null
    setSettings: (settings: Settings) => void
}

export const useSettingsStore = create<SettingsStore>((set) => ({
    settings: null,
    setSettings: (settings) => set({ settings }),
}))