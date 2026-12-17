import styles from './Radio.module.scss'
import cn from 'classnames'

type Props = {
  checked: boolean
  onChange: () => void
  label?: string
  disabled?: boolean
}

export const Radio = ({ checked, onChange, label, disabled }: Props) => {
    return (
        <label className={cn(styles.wrapper, { [styles.disabled]: disabled })}>
            <input
                type="radio"
                checked={checked}
                onChange={onChange}
                disabled={disabled}
                className={styles.native}
            />

            <div className={cn(styles.custom, { [styles.checked]: checked })} />

            {label && <span className={styles.label}>{label}</span>}
        </label>
    )
}