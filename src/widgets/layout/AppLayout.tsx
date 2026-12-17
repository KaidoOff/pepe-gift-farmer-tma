import { Outlet } from 'react-router-dom'
import { TopBar } from '@/shared/ui/TopBar/TopBar'
import { BottomBar } from '@/shared/ui/BottomBar/BottomBar'
import styles from './AppLayout.module.scss'
import { useLayout, LayoutProvider } from '@/widgets/layout/context/LayoutContext'
import { BootManager } from '../../app/boot/BootManager'


const LayoutContent = () => {

  const { topContent, bottomContent, navHidden } = useLayout()

  return (
    <div className={styles.app}>

      <TopBar content={topContent} />

      <div className={styles.content}>
        <BootManager>
          <Outlet />
        </BootManager>
      </div>

      <BottomBar content={bottomContent} navHidden={navHidden} />

    </div>
  )
}
export const AppLayout = () => (
    <LayoutProvider>
        <LayoutContent />
    </LayoutProvider>
)

