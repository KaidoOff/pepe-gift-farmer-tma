import styles from './TSpinner.module.scss'
import clsx from 'clsx'

interface Props {
  size?: number
  thickness?: number
  color?: string
  className?: string
}

export const TSpinner = ({
    size = 20,
    thickness = 1,
    color = '#fff',
    className,
}: Props) => {
    return (
        <span
            className={clsx(styles.spinner, className)}
            style={{
                width: size,
                height: size,
                borderWidth: thickness,
                borderColor: `${color} ${color} transparent`,
            }}
        />
    )
}