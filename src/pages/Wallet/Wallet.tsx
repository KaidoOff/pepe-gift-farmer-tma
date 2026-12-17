import { useEffect, useState } from 'react'
import { useLayout } from '@/widgets/layout/context/LayoutContext'
import styles from './Wallet.module.scss'
import { TButton } from '@/shared/ui/TButton/TButton'
import { ItemList } from '@/shared/ui/ItemList/ItemList'
import { ItemListItem } from '@/shared/ui/ItemList/ItemListItem'
import type { Transaction, WalletMode, Currency } from './types/types'
import { AppHeader } from '@/shared/ui/AppHeader/AppHeader'
import { useWallet } from '@/app/providers/WalletProvider'
import { useModal } from '@/shared/hooks/use-modal/useModal'
import { telegram } from '@/shared/lib/telegram'
import { WalletInfoModal } from './WalletModal/WalletInfoModal'
import EmptyImage from '@/assets/images/empty.png'
import { WithdrawTopContent } from './Withdraw/WithdrawTop'
import { WithdrawBody, WithdrawBottomContent } from './Withdraw/WithdrawBody'
import { DepositTopContent } from './Deposit/DepositTop'
import { DepositBody, DepositList } from './Deposit/DepositBody'
import { useToast } from '../../shared/hooks/use-toast/useToast'
import { motion } from 'framer-motion'

import ArrowUp from '@/assets/images/arrow-up.svg'
import ArrowDown from '@/assets/images/arrow-down.svg'
import { useTranslation } from 'react-i18next'
import { useTransactions } from '../../features/finance/useTransactions'
import { financeApi } from '../../features/finance/finance.api'
import { useUser } from '../../entities/user/useUser'
import { useWalletConnect } from '../../shared/hooks/use-wallet-connect/useWalletConnect'
import { useAutoTranslate } from '../../shared/hooks/use-auto-translate/useAutoTranslate'
import { queryClient } from '../../shared/api/queryClient'
import { TonConnectUI, useTonConnectUI } from '@tonconnect/ui-react'
import { beginCell, toNano } from "@ton/core";
import { TonClient, Address } from "@ton/ton";
import Decimal from "decimal.js"
import { useSettings } from '@/entities/settings/useSettings'
import { userApi } from '@/entities/user/user.api'
import { toastService } from '@/app/services/toast.service'

const tonClient = new TonClient({
  endpoint: "https://toncenter.com/api/v2/jsonRPC",
});

// USDT master (TON)
const USDT_MASTER = Address.parse(
  "EQCxE6mUtQJKFnGfaROTKOt1lZbDiiX1kCixRv7Nw2Id_sDs"
);


// анимация списка
const listVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.06,
        },
    },
}

const itemVariants = {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0 },
}

export const WalletPage = () => {
    const { setTopContent, setBottomContent } = useLayout()
    const { walletAddress, connect } = useWallet()
    const { openModal, closeModal } = useModal()
    const { toast } = useToast()

    const [tonConnectUI] = useTonConnectUI()

    const { connectWallet } = useWalletConnect()

    const settings = useSettings()

    const handleConnect = async () => {

        const address = await connectWallet()

        if (!address) return

        connect(address)

    }

    const { t, i18n } = useTranslation()

    const { data: transactions = [] } = useTransactions()
    const { user } = useUser();

    const { translate } = useAutoTranslate()

    const [mode, setMode] = useState<WalletMode>('main')

    const balance = (user?.balance_cents ?? 0) / 100;
    const canWithdraw = balance > 0
    const canDeposit = !!walletAddress

    const [depositAmount, setDepositAmount] = useState('1.00')
    const [depositCurrency, setDepositCurrency] = useState<Currency>('usdt')
    const [withdrawAmount, setWithdrawAmount] = useState('')
    const [touched, setTouched] = useState(false)

    const MIN_WITHDRAW = settings?.min_withdraw_amount_cents / 100;
    const MIN_DEPOSIT = Number(settings?.min_deposit_amount ?? 0);

    const withdrawNumber = parseFloat(withdrawAmount)
    let withdrawError = ''

    if (touched) {
        if (withdrawNumber < MIN_WITHDRAW) {
            withdrawError = t('wallet.withdraw.min_amount', { min: MIN_WITHDRAW })
        } else if (withdrawNumber > balance) {
            withdrawError = t('wallet.withdraw.insufficient')
        }
    }

    const depositNumber = parseFloat(depositAmount)
    let depositError = ''

    if (touched && mode === 'deposit') {
        if (!depositAmount) {
            depositError = t('wallet.deposit.error_required')
        } else if (isNaN(depositNumber)) {
            depositError = t('wallet.deposit.error_invalid')
        } else if (depositNumber < MIN_DEPOSIT) {
            depositError = t('wallet.deposit.error_min', { min: MIN_DEPOSIT })
        }
    }

    const isWithdrawDisabled =
        !withdrawAmount ||
        isNaN(withdrawNumber) ||
        withdrawNumber < MIN_WITHDRAW ||
        withdrawNumber > balance ||
        !walletAddress

    const resetForms = () => {
        setDepositAmount('1.0')
        setWithdrawAmount('')
        setTouched(false)
    }

    async function getUserJettonWallet(userAddress: string) {
        const user = Address.parse(userAddress);

        const cell = beginCell()
            .storeAddress(user)
            .endCell();

        const result = await tonClient.runMethod(
            USDT_MASTER,
            "get_wallet_address",
            [{ type: "slice", cell }]
        );

        const slice = result.stack.readCell();
        const jettonWallet = slice.beginParse().loadAddress();

        return jettonWallet.toString();
    }

    // Telegram back button
    useEffect(() => {
        if (mode !== 'main') {
        telegram.BackButton.show()
        telegram.BackButton.onClick(() => {
            resetForms()
            setMode('main')
        })
        } else {
        telegram.BackButton.hide()
        }

        return () => {
        telegram.BackButton.offClick()
        }
    }, [mode])

    // MAIN SCREEN
    useEffect(() => {
        if (mode === 'main') {
        setTopContent(
            <>
            <AppHeader
                showLevel
                showWallet={!!walletAddress}
                showLanguage
                walletAddress={walletAddress ?? undefined}
                onWalletClick={() =>
                openModal({
                    content: <WalletInfoModal onClose={() => closeModal()} />,
                })
                }
            />

            <div className={styles.balance}>
                <motion.p
                className={styles.amount}
                key={balance}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.2 }}
                >
                {balance.toFixed(2)} $
                </motion.p>
            </div>

            <div className={styles.actions}>
                <TButton
                disabled={!canWithdraw}
                appearance="outline"
                variant="secondary"
                onClick={() => {
                    resetForms()
                    setMode('withdraw')
                }}
                >
                {t('wallet.main.withdraw')}
                </TButton>

                <TButton
                disabled={!canDeposit}
                appearance="outline"
                variant="secondary"
                onClick={() => {
                    resetForms()
                    setMode('deposit')
                }}
                >
                {t('wallet.main.deposit')}
                </TButton>
            </div>
            </>
        )

        setBottomContent(
            !walletAddress ? (
            <TButton
                appearance="outline"
                style={{ width: '100%', marginBottom: '20px' }}
                onClick={() =>
                /* connect('0ash12312asdjfh12873sdfgs12asdfsd') */
                    handleConnect()
                }
            >
                {t('wallet.main.connect_wallet')}
            </TButton>
            ) : null
        )
        }
    }, [mode, walletAddress, i18n.language, t])

    useEffect(() => {
        if (mode === 'deposit') {
            setDepositAmount('1.00')
        }
    }, [mode])

    // DEPOSIT
    useEffect(() => {
        if (mode === 'deposit') {
        setTopContent(
            <DepositTopContent
            balance={balance}
            amount={depositAmount}
            setAmount={(v) => {
                setTouched(true)
                setDepositAmount(v)
            }}
            currency={depositCurrency}
            setCurrency={setDepositCurrency}
            error={depositError}
            setTouched={setTouched}
            minAmount={String(MIN_DEPOSIT)}
            />
        )

        setBottomContent(
            <DepositBody
            disabled={!!depositError}
            onSubmit={handleDeposit}
            />
        )
        }
    }, [mode, depositAmount, depositCurrency, depositError, t])

    // WITHDRAW
    useEffect(() => {
        if (mode === 'withdraw') {
        setTopContent(
            <WithdrawTopContent
            balance={balance}
            withdrawAmount={withdrawAmount}
            walletAddress={walletAddress}
            setWithdrawAmount={(v) => {
                setTouched(true)
                setWithdrawAmount(v)
            }}
            withdrawError={withdrawError}
            setTouched={setTouched}
            minAmount={String(MIN_WITHDRAW)}
            />
        )

        setBottomContent(
            <WithdrawBottomContent
            disabled={isWithdrawDisabled}
            onSubmit={handleWithdraw}
            walletAddress={walletAddress}
            onConnect={() =>
                /* connect('0ash12312asdjfh12873sdfgs12asdfsd') */
                handleConnect()
            }
            />
        )
        }
    }, [mode, withdrawAmount, withdrawError, walletAddress, t])

function createJettonPayload(
  amount: string,
  recipient: string,
  responseAddress: string,
  comment?: string
) {

  const forwardPayload = comment
    ? beginCell()
        .storeUint(0, 32)
        .storeStringTail(comment)
        .endCell()
    : null;

  const cell = beginCell()
    .storeUint(0x0f8a7ea5, 32)
    .storeUint(0, 64)
    .storeCoins(amount)
    .storeAddress(Address.parse(recipient))
    .storeAddress(Address.parse(responseAddress))

    .storeMaybeRef(null)

    .storeCoins(toNano("0.02"))
    .storeMaybeRef(forwardPayload) 

    .endCell();

  return cell.toBoc().toString("base64");
}

    const handleDeposit = async () => {
        if (!walletAddress) return;

        const amountNumber = new Decimal(depositAmount)
            .mul(100)
            .toDecimalPlaces(0)
            .toNumber();

        if (isNaN(amountNumber) || amountNumber <= 0) return;

        if (!tonConnectUI) {
            toast({
            message: t("wallet.deposit.error_no_tonconnect"),
            type: "error",
            });
            return;
        }

        const projectAddress = settings?.ton_wallet_address;
        const startBalance = user?.balance_cents ?? 0;

        try {
            const res = await financeApi.tonDeposit(amountNumber, depositCurrency);
            const comment = res?.data?.data?.comment || "";

            // ================= TON =================
            if (depositCurrency === "ton") {
            const payload = beginCell()
                .storeUint(0, 32)
                .storeStringTail(comment)
                .endCell()
                .toBoc()
                .toString("base64");

            await tonConnectUI.sendTransaction({
                validUntil: Math.floor(Date.now() / 1000) + 60,
                messages: [
                {
                    address: projectAddress,
                    amount: new Decimal(depositAmount).mul(10 ** 9).toFixed(0),
                    payload,
                },
                ],
            });
            }

            // ================= USDT =================
            if (depositCurrency === "usdt") {
            const USER_JETTON_WALLET = await getUserJettonWallet(walletAddress);

            const amount = new Decimal(depositAmount)
                .mul(10 ** 6)
                .toFixed(0);

            const payload = createJettonPayload(
                amount,
                projectAddress,
                walletAddress,
                comment
            );

            await tonConnectUI.sendTransaction({
                validUntil: Math.floor(Date.now() / 1000) + 60,
                messages: [
                {
                    address: USER_JETTON_WALLET,
                    amount: toNano("0.05").toString(),
                    payload,
                },
                ],
            });
            }
            const loadingToast = toast({
            message: t("wallet.deposit.waiting"),
            type: "loading",
            });

            const startTime = Date.now();
            const maxTime = 3 * 60 * 1000;
            const interval = 4000;

            const checkBalance = async () => {
            try {
                const freshUser = await userApi.me();
                const newBalance = freshUser.data.user.balance_cents;

                if (newBalance > startBalance) {
                toastService.close(loadingToast);

                queryClient.setQueryData(["user"], freshUser.data.user);

                toast({
                    message: t("wallet.deposit.toast", {
                        amount: amountNumber, 
                        currency: depositCurrency === 'usdt' ? 'USDT' : 'TON'
                    }),
                    type: "success",
                });

                queryClient.setQueryData(['user'], freshUser.data.user)

                await queryClient.invalidateQueries({ queryKey: ["transactions"] });

                resetForms();
                setMode("main");
                return;
                }

                if (Date.now() - startTime < maxTime) {
                setTimeout(checkBalance, interval);
                } else {
                toastService.close(loadingToast);

                toast({
                    message: t("wallet.deposit.timeout"),
                    type: "error",
                });
                }
            } catch {
                if (Date.now() - startTime < maxTime) {
                setTimeout(checkBalance, interval);
                }
            }
            };

            setTimeout(checkBalance, interval);

        } catch (error: any) {

            const message =
            error?.response?.data?.message ||
            error?.response?.data?.error ||
            error?.message ||
            "Transaction failed";

            const translated = await translate(message);

            toast({
            message: translated,
            type: "error",
            });

            console.error(error);
        }
        };

    const handleWithdraw = async () => {

        const cents = Number(withdrawAmount) * 100

        try {

            await financeApi.withdraw(cents)

            queryClient.setQueryData(['user'], (old: any) => {
                if (!old) return old

                return {
                    ...old,
                    balance_cents: old.balance_cents - cents
                }
            })

            toast({
                message: t('wallet.withdraw.toast', { amount: withdrawAmount }),
                type: 'message',
            })

            const freshUser = await userApi.me();
            queryClient.setQueryData(['user'], freshUser.data.user)

            /* const freshTransactions = await financeApi.transactions();
            queryClient.setQueryData(['transactions'], freshTransactions.data.transactions) */

            await queryClient.invalidateQueries({ queryKey: ['transactions'] })

            resetForms()
            setMode('main')

           

        } catch (error: any) {

            const message =
                error?.response?.data?.message ||
                error?.response?.data?.error ||
                error?.message

            const translated = await translate(message)

            toast({
                message: translated,
                type: 'error',
            })
        }
    }

    if (mode === 'deposit') return <DepositList />
    if (mode === 'withdraw') return <WithdrawBody />

    // MAIN HISTORY
    return (
        <motion.div
        className={styles.wrapper}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        style={{paddingBottom: '20px'}}
        >
        {transactions.length === 0 ? (
            <motion.div
            className={styles.empty}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            >
            <div className={styles.friendTitle}>
                <p>{t('wallet.main.empty_title')}</p>
                <span>{t('wallet.main.empty_subtitle')}</span>
            </div>
            <div className={styles.emptyImage}>
                <img src={EmptyImage} alt="" />
            </div>
            </motion.div>
        ) : (
            <>
            <h3 style={{ paddingBottom: '10px', paddingTop: '20px' }}>
                <p>{t('wallet.main.history_title')}</p>
            </h3>

            <motion.div
                variants={listVariants}
                initial="hidden"
                animate="visible"
            >
                <ItemList>
                {transactions.map((tx) => (
                    <motion.div key={tx.id} variants={itemVariants}>
                    <ItemListItem
                        left={
                        <span className={styles.arrow}>
                            <img
                            src={tx.type === 'deposit' ? ArrowUp : ArrowDown}
                            alt=""
                            />
                        </span>
                        }
                        center={
                        <div className={styles.ItemListCenter}>
                            <p>
                            {tx.type === 'deposit'
                                ? `+${tx.amount}`
                                : `-${tx.amount}`}{' '}
                            {tx.currency === 'usdt' ? 'USDT' : 'TON'}
                            </p>
                            <span>{tx.date}</span>
                        </div>
                        }
                        right={
                        <span>
                            {tx.status === 'success' && <span className={styles.success}>{t('wallet.main.success')}</span>}
                            {tx.status === 'pending' && <span className={styles.pending}>{t('wallet.main.pending')}</span>}
                            {tx.status === 'failed' && <span className={styles.failed}>{t('wallet.main.failed')}</span>}
                        </span>
                        }
                        accent={
                        tx.status === 'success'
                            ? 'green'
                            : tx.status === 'failed'
                            ? 'red'
                            : 'default'
                        }
                    />
                    </motion.div>
                ))}
                </ItemList>
            </motion.div>
            </>
        )}
        </motion.div>
    )
}