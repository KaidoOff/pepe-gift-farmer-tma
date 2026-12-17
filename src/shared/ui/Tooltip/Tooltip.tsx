import { useState, useRef, useEffect, useLayoutEffect } from 'react'
import { createPortal } from 'react-dom'
import styles from './Tooltip.module.scss'

type Position = 'top' | 'bottom' | 'left' | 'right'

type Props = {
    content: string
    children: React.ReactNode
    offset?: number
    position?: Position 
}

export const Tooltip = ({
    content,
    children,
    offset = 8,
    position
}: Props) => {
    const [open, setOpen] = useState(false)
    const [coords, setCoords] = useState<{ top: number; left: number } | null>(null)
    const [finalPosition, setFinalPosition] = useState<Position>('top')

    const triggerRef = useRef<HTMLDivElement>(null)
    const tooltipRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const handleClick = (e: MouseEvent) => {
            if (
                triggerRef.current &&
                !triggerRef.current.contains(e.target as Node) &&
                tooltipRef.current &&
                !tooltipRef.current.contains(e.target as Node)
            ) {
                setOpen(false)
            }
        }

        document.addEventListener('mousedown', handleClick)
        return () => document.removeEventListener('mousedown', handleClick)
    }, [])

    useLayoutEffect(() => {
        if (!open || !triggerRef.current || !tooltipRef.current) return

        const triggerRect = triggerRef.current.getBoundingClientRect()
        const tooltipRect = tooltipRef.current.getBoundingClientRect()

        let top = 0
        let left = 0
        let chosenPosition: Position = 'top'

        if (position) {
            chosenPosition = position
        } else {
            if (triggerRect.top - tooltipRect.height - offset > 8) {
                chosenPosition = 'top'
            } else {
                chosenPosition = 'bottom'
            }
        }

        switch (chosenPosition) {
            case 'top':
                top = triggerRect.top - tooltipRect.height - offset
                left = triggerRect.left + triggerRect.width / 2 - tooltipRect.width / 2
                break
            case 'bottom':
                top = triggerRect.bottom + offset
                left = triggerRect.left + triggerRect.width / 2 - tooltipRect.width / 2
                break
            case 'left':
                top = triggerRect.top + triggerRect.height / 2 - tooltipRect.height / 2
                left = triggerRect.left - tooltipRect.width - offset
                break
            case 'right':
                top = triggerRect.top + triggerRect.height / 2 - tooltipRect.height / 2
                left = triggerRect.right + offset
                break
        }

        if (left < 8) left = 8
        if (left + tooltipRect.width > window.innerWidth - 8) left = window.innerWidth - tooltipRect.width - 8
        if (top < 8) top = 8
        if (top + tooltipRect.height > window.innerHeight - 8) top = window.innerHeight - tooltipRect.height - 8

        setCoords({ top, left })
        setFinalPosition(chosenPosition)
    }, [open, offset, position])

    return (
        <>
            <div
                ref={triggerRef}
                onClick={() => setOpen(prev => !prev)}
                className={styles.trigger}
            >
                {children}
            </div>

            {open &&
                createPortal(
                    <div
                        ref={tooltipRef}
                        className={`${styles.tooltip} ${styles[finalPosition]}`}
                        style={{
                            top: coords?.top,
                            left: coords?.left
                        }}
                    >
                        {content}
                    </div>,
                    document.body
                )}
        </>
    )
}