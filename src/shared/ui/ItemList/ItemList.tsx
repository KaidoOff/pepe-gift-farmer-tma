import styles from './ItemList.module.scss'

interface ItemListProps {
  titleStart?: string,
  titleEnd?: string,
  children: React.ReactNode
}

export const ItemList = ({ titleStart, titleEnd, children }: ItemListProps) => {
  return (
        <div className={styles.list}>
            <div className={styles.header}>
                {titleStart && <p className={styles.title}>{titleStart}</p>}
                {titleEnd && <p className={styles.title}>{titleEnd}</p>}
            </div>
            <div className={styles.items}>{children}</div>
        </div>
  )
}