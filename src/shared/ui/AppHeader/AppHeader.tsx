import { TButton } from '../TButton/TButton'
import styles from './AppHeader.module.scss'
import IconLink from '@/assets/images/unlink.svg'
import IconWallet from '@/assets/images/wallet.svg'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { Tooltip } from '../Tooltip/Tooltip'
import { useUser } from '../../../entities/user/useUser'

interface Props {
    /* level?: number
    balance?: number */
    walletAddress?: string
    title?: string

    showLevel?: boolean
    showBalance?: boolean
    showWallet?: boolean
    showLanguage?: boolean
    showTitle?: boolean

    onWalletClick?: () => void
    onLanguageClick?: () => void
}

export const AppHeader = ({
    /* level = ,
    balance, */
    walletAddress,
    title,
    showLevel = true,
    showBalance = false,
    showWallet = false,
    showTitle = false,
    showLanguage = true,
    onWalletClick,
    onLanguageClick,
}: Props) => {

    const { t, i18n } = useTranslation()

    const navigate = useNavigate()

    const { user } = useUser();

    const formatBalance = (cents?: number) => {
        if (!cents) return '0'

        const value = cents / 100

        return Number.isInteger(value)
            ? value.toString()
            : value.toFixed(2)
    }


    return (
        <div className={styles.header}>
            {showLevel && (
                <TButton variant="secondary" appearance="outline">
                    <Tooltip content={t("ui.AppHeader.tooltip")} position={'bottom'} offset={12}>{user?.plush_level} lvl</Tooltip>
                </TButton>
            )}


            {showWallet && (
                <TButton
                    variant='secondary'
                    appearance='outline'
                    onClick={onWalletClick}
                >
                    {walletAddress ? (
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            padding: '0 5px'
                        }}>
                            <img src={IconLink} alt="" />
                            <span>
                                {walletAddress.slice(0, 6)}...
                            </span>
                        </div>
                    ) : (
                         <div style={{
                            display: 'flex',
                            alignItems: 'center',
                        }}>
                            <img src={IconWallet} alt="" /> 
                        </div>
                        
                    )}
                </TButton>
            )}

            {showBalance && (
                <TButton 
                    variant='secondary'
                    appearance='outline'
                    onClick={() => {navigate('/wallet')}}
                >
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '0 5px'
                    }}>
                        <img src={IconWallet} alt="" /> 
                        <span>{formatBalance(user?.balance_cents)} $</span>
                    </div>
                </TButton>
            )}

            {showTitle && (
                <p style={{fontSize: '14px', fontWeight: '700'}}className={styles.title}>{title}</p>
            )}

            {showLanguage && (
            <TButton
                variant='secondary'
                appearance='outline'
                onClick={() => {
                const newLang = i18n.language === 'ru' ? 'en' : 'ru'
                i18n.changeLanguage(newLang)
                }}
            >
                {i18n.language.toUpperCase()}
            </TButton>
            )}
        </div>
    )
}