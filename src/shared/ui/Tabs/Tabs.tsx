import React from 'react'
import styles from './Tabs.module.scss'
import clsx from 'clsx'

export interface TabItem<T = string> {
    label: string
    value: T
}

interface TabsProps<T = string> {
    items: TabItem<T>[]
    value: T
    onChange: (value: T) => void
    fullWidth?: boolean
}

export function Tabs<T extends string | number>({
    items,
    value,
    onChange,
    fullWidth = true,
}: TabsProps<T>) {
    return (
        <div className={clsx(styles.tabs, fullWidth && styles.fullWidth)}>
            {items.map((item) => (
                <button
                key={String(item.value)}
                className={clsx(
                    styles.tab,
                    value === item.value && styles.active
                )}
                onClick={() => onChange(item.value)}
                >
                {item.label}
                </button>
            ))}
        </div>
    )
}