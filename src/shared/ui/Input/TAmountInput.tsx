import styles from './TAmountInput.module.scss'
import clsx from 'clsx'

interface Props {
  value: string
  placeholder: string
  onChange: (v: string) => void
  balance: number
  error?: boolean
  errorText?: string
  onFocus?: () => void
  currency?: string
}

export const TAmountInput = ({
  value,
  placeholder,
  onChange,
  balance,
  error,
  errorText,
  currency ="$",
  onFocus,
}: Props) => {

  const handleChange = (val: string) => {
    const cleaned = val.replace(',', '.').replace(/[^0-9.]/g, '')

    const parts = cleaned.split('.')
    if (parts.length > 2) return

    onChange(cleaned)
  }

  return (
    <div className={styles.wrapper}>
      <div className={clsx(styles.amountRow, { [styles.error]: error })}>
        <input
          value={value}
          onChange={(e) => handleChange(e.target.value)}
          onFocus={onFocus}
          placeholder={placeholder}
          inputMode="decimal"
        />

        <span className={styles.dollar}>{currency || '$'}</span>

        {/* <button
          type="button"
          className={styles.max}
          onClick={() => onChange(balance.toString())}
          disabled={balance <= 0}
        >
          MAX
        </button> */}
      </div>

      {error && errorText && (
        <div className={styles.errorText}>{errorText}</div>
      )}
    </div>
  )
}