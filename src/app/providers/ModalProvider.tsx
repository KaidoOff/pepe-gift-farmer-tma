import { useEffect, useState } from 'react'
import { Modal } from '@/widgets/modal/Modal.tsx'
import { modalService, type ModalOptions } from '@/app/services/modal.service'

export const ModalProvider = ({ children }: { children: React.ReactNode }) => {
    const [modals, setModals] = useState<ModalOptions[]>([])

    useEffect(() => {
        return modalService.subscribe(setModals)
    }, [])

    return (
        <>
            {children}
            <Modal modals={modals} />
        </>
    )
}