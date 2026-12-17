import type { ReactNode } from 'react'
import styles from './BottomBar.module.scss'
import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

interface Props {
  content?: ReactNode
  navHidden?: boolean
}

export const BottomBar = ({ content, navHidden = false }: Props) => {

    if (navHidden && !content) return null

    const { t } = useTranslation()

    return (
        <div className={styles.BottomBar}>
        {content}

        {!navHidden && (<div className={styles.BottomNav}>

                <NavLink
                    to="/"
                    end
                    className={({ isActive }) =>
                        isActive ? `${styles.NavButton} ${styles.active}` : styles.NavButton
                    }
                >

                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 21V12" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M11.9999 7H7.94995C5.17974 7 5.01016 3 7.94995 3C11.0999 3 11.9999 7 11.9999 7Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M12 7H16.05C18.9459 7 18.9459 3 16.05 3C12.9 3 12 7 12 7Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M20 12V19C20 20.1046 19.1046 21 18 21H6C4.89543 21 4 20.1046 4 19V12M21 12V9C21 7.89543 20.1046 7 19 7H5C3.89543 7 3 7.89543 3 9V12H21Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>

                    <span>{t('ui.BottomBar.home')}</span>

                </NavLink>

                <NavLink
                    to="/friends"
                    className={({ isActive }) =>
                        isActive ? `${styles.NavButton} ${styles.active}` : styles.NavButton
                    }
                >

                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7.75 3.5C5.12665 3.5 3 5.75956 3 8.54688C3 14.125 12 20.5 12 20.5C12 20.5 21 14.125 21 8.54688C21 5.09375 18.8734 3.5 16.25 3.5C14.39 3.5 12.7796 4.63593 12 6.2905C11.2204 4.63593 9.61003 3.5 7.75 3.5Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M15 15.5C15 11.6388 9 11.6388 9 15.5" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M12 12.5C13.1046 12.5 14 11.6046 14 10.5C14 9.39543 13.1046 8.5 12 8.5C10.8954 8.5 10 9.39543 10 10.5C10 11.6046 10.8954 12.5 12 12.5Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>

                    <span>{t('ui.BottomBar.friends')}</span>

                </NavLink>

                <NavLink
                    to="/wallet"
                    className={({ isActive }) =>
                        isActive ? `${styles.NavButton} ${styles.active}` : styles.NavButton
                    }
                >

                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5.70386 7.13594C8.08612 5.89871 11.1173 4.75727 13.9454 4.06163C14.7727 3.85808 15.6276 4.1642 16.0579 4.89935C16.3652 5.42457 16.7403 6.14456 17.137 7.08565M14.4024 14.9616C14.4403 15.8117 15.0956 16.4451 15.9453 16.479C16.3783 16.4966 16.9167 16.5089 17.5697 16.5089C18.2226 16.5089 18.761 16.4966 19.194 16.479C20.0441 16.4451 20.6991 15.8117 20.737 14.9616C20.7521 14.6156 20.7625 14.2017 20.7625 13.7152C20.7625 13.2287 20.7521 12.8148 20.737 12.4688C20.6991 11.6187 20.0437 10.9853 19.194 10.9514C18.6528 10.9306 18.1113 10.9206 17.5697 10.9215C16.9167 10.9215 16.3783 10.9338 15.9453 10.9514C15.0952 10.9853 14.4403 11.6187 14.4024 12.4688C14.3847 12.884 14.3762 13.2996 14.3768 13.7152C14.3768 14.2021 14.3872 14.6156 14.4024 14.9616Z" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M19.1157 10.9482C19.0908 10.2807 19.0518 9.61378 18.9988 8.9479C18.9158 7.92978 18.1252 7.1639 17.1062 7.09326C15.9329 7.01184 14.1225 6.93042 11.583 6.93042C9.0435 6.93042 7.23276 7.01184 6.05939 7.09326C5.04087 7.1635 4.25024 7.92978 4.16723 8.9479C4.08142 9.99915 4 11.5652 4 13.7152C4 15.8652 4.08142 17.4309 4.16723 18.4825C4.25024 19.5007 5.04087 20.2665 6.05979 20.3372C7.23276 20.4186 9.0435 20.5 11.583 20.5C14.1225 20.5 15.9333 20.4186 17.1062 20.3372C18.1252 20.2669 18.9158 19.5007 18.9988 18.4825C19.0423 17.9505 19.0846 17.2868 19.1157 16.4822M17.1705 13.3161V14.1143" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>

                    <span>{t('ui.BottomBar.wallet')}</span>

                </NavLink>

            </div>)}
            
        </div>
    )
}