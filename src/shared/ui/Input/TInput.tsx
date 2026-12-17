import {
  InputHTMLAttributes,
  forwardRef,
  useState,
} from 'react'
import clsx from 'clsx'
import styles from './TInput.module.scss'

interface Props extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  value: string
  onChange: (val: string) => void
  error?: boolean
  errorText?: string
  clearable?: boolean
}

export const TInput = forwardRef<HTMLInputElement, Props>(
  ({ error, errorText, clearable, className, value, onChange, ...props }, ref) => {
    const [focused, setFocused] = useState(false)

    return (
      <div className={styles.wrapper}>
        <div
          className={clsx(
            styles.input,
            {
              [styles.focused]: focused,
              [styles.error]: error,
            },
            className
          )}
        >
          <input
            ref={ref}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            {...props}
          />

          {clearable && value && (
            <button
              type="button"
              className={styles.clear}
              onClick={() => onChange('')}
            >
              ✕
            </button>
          )}
        </div>

        {error && errorText && (
          <div className={styles.errorText}>{errorText}</div>
        )}
      </div>
    )
  }
)