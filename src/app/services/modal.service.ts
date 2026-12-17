import type { ReactNode } from 'react'

export type ModalOptions = {
    id?: string
    content: ReactNode
    onClose?: () => void
    disableBackdropClose?: boolean
}

type Listener = (modals: ModalOptions[]) => void

class ModalService {
    private modals: ModalOptions[] = []
    private listeners: Listener[] = []

    subscribe(listener: Listener) {
        this.listeners.push(listener)
        listener(this.modals)

        return () => {
            this.listeners = this.listeners.filter(l => l !== listener)
        }
    }

    open(options: ModalOptions) {
        const modal = {
            ...options,
            id: options.id || crypto.randomUUID(),
        }

        document.documentElement.dataset.modalOpen = 'true'

        this.modals = [...this.modals, modal]
        this.emit()
    }

    close(id?: string) {
        if (!this.modals.length) return

        if (!id) {
            const last = this.modals[this.modals.length - 1]
            last?.onClose?.()
            this.modals = this.modals.slice(0, -1)
        } else {
            const modal = this.modals.find(m => m.id === id)
            modal?.onClose?.()
            this.modals = this.modals.filter(m => m.id !== id)
        }

        delete document.documentElement.dataset.modalOpen

        this.emit()
    }

    clear() {
        this.modals.forEach(m => m.onClose?.())
        this.modals = []
        if (this.modals.length === 0) {
            delete document.documentElement.dataset.modalOpen
        }
        this.emit()
    }

    private emit() {
        this.listeners.forEach(l => l(this.modals))
    }
}

export const modalService = new ModalService()