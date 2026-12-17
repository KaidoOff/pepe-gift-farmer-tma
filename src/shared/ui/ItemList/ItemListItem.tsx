import styles from './ItemList.module.scss'

interface ItemListItemProps {
  left?: React.ReactNode
  center: React.ReactNode
  right?: React.ReactNode
  accent?: 'green' | 'red' | 'default'
}

export const ItemListItem = ({
    left,
    center,
    right,
    accent = 'default',
}: ItemListItemProps) => {
    return (
        <div className={`${styles.item} ${styles[accent]}`}>
            {left && <div className={styles.left}>{left}</div>}
            <div className={styles.center}>{center}</div>
            {right && <div className={styles.right}>{right}</div>}
        </div>
    )
}