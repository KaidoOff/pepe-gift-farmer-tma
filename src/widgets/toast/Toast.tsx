import { useEffect, useState } from "react"
import { toastService, type ToastItem } from "../../app/services/toast.service"
import styles from "./Toast.module.scss"
import { TSpinner } from "../../shared/ui/TSpinner/TSpinner"
import { AnimatePresence, motion } from "framer-motion"

import IconSuccess from "@/assets/images/toast/success.svg"
import IconError from "@/assets/images/toast/error.svg"
import IconMessage from "@/assets/images/toast/message.svg"

const toastVariants = {
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
}

export const Toast = () => {
    const [toasts, setToasts] = useState<ToastItem[]>([])

    useEffect(() => {
        const listener = (items: ToastItem[]) => {
            setToasts(items)
        }

        toastService.subscribe(listener)
        setToasts(toastService.getToasts())

        return () => toastService.unsubscribe(listener)
    }, [])

    if (!toasts.length) return null

    return (
        <div className={styles.container}>
            <AnimatePresence>
                {toasts.map(toast => (
                    <motion.div
                        key={toast.id}
                        className={`${styles.toast} ${styles[toast.type || 'info']}`}
                        variants={toastVariants}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        transition={{ duration: 0.25 }}
                    >
                        <div className={styles.icon}>
                            {toast.type === 'loading' ? (
                                <TSpinner size={16}/>
                            ) : toast.type === 'success' ? (
                                <img src={IconSuccess} alt="" />
                            ) : toast.type === 'error' ? (
                                <img src={IconError} alt="" />
                            ) : (
                                <img src={IconMessage} alt="" />
                            )}
                        </div>

                        <div className={styles.message}>{toast.message}</div>

                        <div
                            className={styles.close}
                            onClick={() => toastService.close(toast.id)}
                        >
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M4.26665 12.6667L3.33331 11.7334L7.06665 8.00004L3.33331 4.26671L4.26665 3.33337L7.99998 7.06671L11.7333 3.33337L12.6666 4.26671L8.93331 8.00004L12.6666 11.7334L11.7333 12.6667L7.99998 8.93337L4.26665 12.6667Z" fill="#999999"/>
                            </svg>
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    )
}