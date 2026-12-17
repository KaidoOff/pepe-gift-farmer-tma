import { IMaskInput } from 'react-imask'
import styles from './TInput.module.scss'
import clsx from 'clsx'

interface Props {
  value: string
  onChange: (val: string) => void
  error?: boolean
  clearable?: boolean
}

export const TPhoneInput = ({
  value,
  onChange,
  error,
  clearable,
}: Props) => {
  return (
    <div className={styles.wrapper}>
      <div className={clsx(styles.input, error && styles.error)}>
        <IMaskInput
          mask="+7 (000) 000-00-00"
          value={value}
          onAccept={(val) => onChange(String(val))}
          unmask={false}
          placeholder="+7 (000) 000-00-00"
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
    </div>
  )
}