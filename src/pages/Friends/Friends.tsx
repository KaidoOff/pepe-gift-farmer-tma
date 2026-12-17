import { useEffect, useState } from 'react'
import { useLayout } from '@/widgets/layout/context/LayoutContext'
import styles from './Friends.module.scss'
import { ItemList } from '@/shared/ui/ItemList/ItemList'
import { ItemListItem } from '@/shared/ui/ItemList/ItemListItem'
import { TButton } from '@/shared/ui/TButton/TButton'
import IconCopy from '@/assets/images/friend/copy.svg'
import EmptyImage from '@/assets/images/empty.png'
import { useToast } from '../../shared/hooks/use-toast/useToast'
import { AppHeader } from '../../shared/ui/AppHeader/AppHeader'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useReferrals } from '../../features/finance/useReferals'
import { TSpinner } from '../../shared/ui/TSpinner/TSpinner'
import { ArrowSwitch } from '../../shared/ui/ArrowSwitch/ArrowSwitch'
import { openTelegramLink, shareURL } from '@tma.js/sdk'
import { useUser } from '../../entities/user/useUser'
import { useSettings } from '@/entities/settings/useSettings'

const listVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
}

const itemVariants = {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0 },
}

const BOT_URL = import.meta.env.VITE_API_BOT_URL

export const FriendsPage = () => {
    const { setTopContent, setBottomContent } = useLayout()
    const { toast } = useToast()
    const { t, i18n } = useTranslation()
    const { referrals, page, totalPages, totalReferrals, loading, fetchPage } = useReferrals(20)

    const [initialLoaded, setInitialLoaded] = useState(false)
    /* const [totalReferrals, setTotalReferrals] = useState(0) */

    const { user } = useUser()

    const settings = useSettings()

    const referralLink = `${BOT_URL}?start=${user.id}`

    useEffect(() => {
        const load = async () => {

            if (referrals.length > 0) {
                setInitialLoaded(true)
                return
            }

            await fetchPage(1, true)
            setInitialLoaded(true)
        }

        load()

        const interval = setInterval(() => {
            fetchPage(page, false)
        }, 60000)

        return () => clearInterval(interval)

    }, [])

    /* useEffect(() => {
        setTotalReferrals(referrals.length)
    }, [referrals]) */

    const handlePrev = () => fetchPage(page - 1)
    const handleNext = () => fetchPage(page + 1)

    const handleCopy = () => {
        navigator.clipboard.writeText(referralLink)
        toast({ type: 'success', message: t('friends.link_copied') })
    }

    useEffect(() => {
        setTopContent(
            <AppHeader showLevel showBalance showLanguage />
        )

        setBottomContent(
            <div className={styles.buttonWrapper}>
                <TButton className={styles.inviteBtn} appearance="outline" onClick={() => shareURL(referralLink)}>
                    {t('friends.invite')}
                </TButton>

                <TButton className={styles.copyBtn} appearance="outline" onClick={handleCopy}>
                    <img src={IconCopy} alt="" />
                </TButton>
            </div>
        )

        return () => {
        setTopContent(null)
        setBottomContent(null)
        }
    }, [i18n, t])

    return (
        <motion.div
        className={styles.wrapper}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        >
        <motion.div
            className={styles.stats}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
        >
            <div style={{ borderColor: '#1C56F7' }}>
            <p>{settings?.referral_bonus_percent ?? 0}%</p>
            <span>{t('friends.percent_bonus')}</span>
            </div>

            <div>
            <motion.p
                key={totalReferrals}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.2 }}
            >
                {totalReferrals}
            </motion.p>
            <span>{t('friends.invited_count')}</span>
            </div>
        </motion.div>

        {!initialLoaded ? (
            <p style={{ textAlign: 'center', margin: '80px 0' }}>
            <TSpinner />
            </p>
        ) : referrals.length === 0 ? (
            <motion.div className={styles.empty} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
            <div className={styles.friendTitle}>
                <p>{t('friends.empty_title')}</p>
                <span>{t('friends.empty_subtitle')}</span>
            </div>
            <div className={styles.emptyImage}>
                <img src={EmptyImage} alt="" />
            </div>
            </motion.div>
        ) : (
            <>
            <div className={styles.friendTitle}>
                <p>{t('friends.list_title')}</p>
                <span>{t('friends.list_subtitle')}</span>
            </div>

            <motion.div variants={listVariants} initial="hidden" animate="visible">
                <ItemList titleStart={t('friends.place')} titleEnd={t('friends.income')}>
                {referrals.map((friend, index) => (
                    <motion.div key={friend.id} variants={itemVariants}>
                    <ItemListItem
                        left={<span className={styles.arrow}>{index + 1}</span>}
                        center={
                        <div>
                            <p>{friend.username || friend.telegram_id}</p>
                            <span>{friend.plush_level} lvl</span>
                        </div>
                        }
                        right={<span>{(friend.income_cents / 100).toFixed(2)} $</span>}
                    />
                    </motion.div>
                ))}
                </ItemList>
            </motion.div>

            {totalPages > 1 && (
                <div style={{width: '50%', height: '48px', position: 'relative', margin: '0 auto', marginTop: '10px'}}>
                    <ArrowSwitch
                        onPrev={handlePrev}
                        onNext={handleNext}
                        hasPrev={page > 1}
                        hasNext={page < totalPages}
                    />
                    <p style={{position: 'absolute', transform: 'translate(-50%, -50%)', left: '50%', top: '50%'}}>{page} / {totalPages}</p>
                </div>
            )}
            </>
        )}
        </motion.div>
    )
}