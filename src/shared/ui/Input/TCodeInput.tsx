import { useState, useRef } from 'react'
import clsx from 'clsx'
import styles from './TCodeInput.module.scss'

interface Props {
  length?: number
  value: string
  onChange?: (code: string) => void
  error?: boolean
}

export const TCodeInput = ({
  length = 4,
  value,
  onChange,
  error,
}: Props) => {
  const [values, setValues] = useState<string[]>(
    value.split('').concat(Array(length).fill('')).slice(0, length)
  )

  const inputsRef = useRef<HTMLInputElement[]>([])

  const handleChange = (val: string, index: number) => {
    if (!/^\d?$/.test(val)) return

    const newValues = [...values]
    newValues[index] = val
    setValues(newValues)

    onChange?.(newValues.join(''))

    if (val && index < length - 1) {
      inputsRef.current[index + 1]?.focus()
    }
  }

  return (
    <div className={clsx(styles.wrapper, error && styles.error)}>
      {values.map((v, i) => (
        <input
          key={i}
          ref={(el) => (inputsRef.current[i] = el!)}
          value={v}
          onChange={(e) => handleChange(e.target.value, i)}
          className={styles.input}
          maxLength={1}
        />
      ))}
    </div>
  )
}