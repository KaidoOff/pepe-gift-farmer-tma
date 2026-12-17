import { ButtonHTMLAttributes } from 'react'
import clsx from 'clsx'
import styles from './TButton.module.scss'
import { TSpinner } from '../TSpinner/TSpinner'

type Variant = 'primary' | 'secondary'
type Appearance = 'filled' | 'outline'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  appearance?: Appearance
  loading?: boolean
}

export const TButton = ({
    variant = 'primary',
    appearance = 'filled',
    loading = false,
    disabled,
    children,
    className,
    ...props
}: Props) => {
    return (
        <button
            className={clsx(
                styles.button,
                styles[`variant-${variant}`],
                styles[`appearance-${appearance}`],
                {
                    [styles.isLoading]: loading,
                    [styles.isDisabled]: disabled,
                },
                className
            )}
            disabled={disabled || loading}
            {...props}
        >
        <span className={styles.content}>
            {children}
        </span>

        {loading && (
            <span className={styles.loader}>
                <TSpinner size={18} />
            </span>
        )}
        </button>
    )
    }