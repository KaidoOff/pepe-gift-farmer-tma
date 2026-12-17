import { v4 as uuid } from "uuid"

export type ToastType = "success" | "error" | "info" | "loading"

export interface ToastOptions {
    message: string
    type?: ToastType
    duration?: number
}

export interface ToastItem extends ToastOptions {
    id: string
}

class ToastService {
    private toasts: ToastItem[] = []
    private queue: ToastItem[] = []
    private timers = new Map<string, NodeJS.Timeout>()
    private limit = 6
    private listeners: ((toasts: ToastItem[]) => void)[] = []

    subscribe(listener: (toasts: ToastItem[]) => void) {
        this.listeners.push(listener)
    }

    unsubscribe(listener: (toasts: ToastItem[]) => void) {
        this.listeners = this.listeners.filter(l => l !== listener)
    }

    private notify() {
        this.listeners.forEach(l => l([...this.toasts]))
    }

    open(options: ToastOptions) {
        const id = crypto.randomUUID()

        const toast: ToastItem = {
            id,
            type: "info",
            duration: 4000,
            ...options,
        }

        if (this.toasts.length < this.limit) {
            this.toasts.push(toast)
            this.startTimer(toast)
        } else {
            this.queue.push(toast)
        }

        this.notify()
        return id
    }

    private startTimer(toast: ToastItem) {
        if (toast.type === "loading") return
        if (!toast.duration) return

        const timer = setTimeout(() => {
            this.close(toast.id)
        }, toast.duration)

        this.timers.set(toast.id, timer)
    }

    close(id: string) {
        this.toasts = this.toasts.filter(t => t.id !== id)

        const timer = this.timers.get(id)
        if (timer) {
            clearTimeout(timer)
            this.timers.delete(id)
        }

        if (this.queue.length > 0) {
            const next = this.queue.shift()!
            this.toasts.push(next)
            this.startTimer(next)
        }

        this.notify()
    }

    update(id: string, options: Partial<ToastOptions>) {
        this.toasts = this.toasts.map(t =>
        t.id === id ? { ...t, ...options } : t
        )
        this.notify()
    }

    clear() {
        this.timers.forEach(timer => clearTimeout(timer))
        this.timers.clear()

        this.toasts = []
        this.queue = []
        this.notify()
    }

    getToasts() {
        return this.toasts
    }
}
export const toastService = new ToastService()