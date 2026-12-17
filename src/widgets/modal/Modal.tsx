import { modalService } from '@/app/services/modal.service'
import styles from './Modal.module.scss'
import type { ModalOptions } from '@/app/services/modal.service'
import { AnimatePresence, motion } from 'framer-motion'

type Props = {
    modals: ModalOptions[]
}

const modalVariants = {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 },
}

export const Modal = ({ modals }: Props) => {
    if (!modals.length) return null

    const topModal = modals[modals.length - 1]

    const handleBackdropClick = () => {
        if (topModal.disableBackdropClose) return
        modalService.close()
    }

    return (
        <AnimatePresence>
            {modals.length > 0 && (
                <div className={styles.overlay}>
                    <motion.div
                        className={styles.backdrop}
                        onClick={handleBackdropClick}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                    />

                    {modals.map((modal, index) => (
                        <motion.div
                            key={modal.id}
                            className={styles.modal}
                            style={{ zIndex: 1000 + index }}
                            variants={modalVariants}
                            initial="initial"
                            animate="animate"
                            exit="exit"
                            transition={{ duration: 0.25 }}
                        >
                            {modal.content}
                        </motion.div>
                    ))}
                </div>
            )}
        </AnimatePresence>
    )
}