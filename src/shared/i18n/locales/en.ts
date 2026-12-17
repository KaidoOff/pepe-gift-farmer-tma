export const en = {
    home: {
        upgrade: 'Upgrade',
        upgrade_confirm: 'Confirm to proceed with the payment',
        level_singular: 'level',
        level_plural: 'levels',
        income_label: 'Income',
        per_day: 'income per day',
        upgrade_success: 'You upgraded the gift to level {{level}}',
        cost: 'Cost',
        close: 'Close',
        tooltip: 'You can level up using USDT or stars. Make your choice and upgrade your gift.',
        starsToast: 'Pending...',
        starsMessage: 'Complete your Stars payment and wait upgrade your level.'
    },

    friends: {
        invite: 'Invite a friend',
        link_copied: 'Link copied successfully',

        percent_bonus: 'For each level your friend upgrades',
        invited_count: 'Number of invited friends',

        empty_title: 'Nothing here yet…',
        empty_subtitle: 'Invite friends and earn bonuses',

        list_title: 'Friends list',
        list_subtitle: 'Invite friends and earn bonuses',

        place: 'Friends',
        income: 'Income',
        level_short: 'lvl'
    },

    wallet: {
        main: {
            withdraw: 'Withdraw',
            deposit: 'Deposit',
            connect_wallet: 'Connect wallet',
            balance_label: 'Balance',
            empty_title: 'Nothing here yet…',
            empty_subtitle: 'Your transactions will be displayed here',
            history_title: 'Transaction history',
            success: 'Successful',
            pending: 'Pending',
            failed: 'Declined',
            toast_connect: "The wallet has been connected",
            toast_disconnect: "You have disconnect the wallet from your account"
        },
        deposit: {
            title: 'Deposit',
            submit: 'Deposit',
            waiting: 'Waiting for transaction confirmation...',
            success_real: 'Funds have been credited successfully',
            timeout: 'Transaction not confirmed. Please try again later',
            error_required: 'Enter an amount',
            error_invalid: 'Invalid amount',
            error_zero: 'Amount must be greater than 0',
            toast: 'Balance topped up by {{amount}} {{currency}}',
            error_min: 'Minimum deposit amount {{min}}',
            conditions_title: 'Deposit conditions',
            conditions_list: {
                min: 'Minimum deposit {{min}}$',
                hours: 'Credited automatically to your balance',
                rate: 'Transactions are carried out on the TON network'
            },
        },
        withdraw: {
            title: 'Withdraw',
            submit: 'Withdraw',
            min_amount: 'Minimum {{min}} USDT',
            insufficient: 'Insufficient funds',
            conditions_title: 'Withdrawal conditions',
            conditions_list: {
                min: 'Minimum {{min}} USDT (TON network)',
                hours: 'Request is processed within {{hours}} business hours',
                rate: 'Rate 0% for withdrawal'
            },
            toast: '{{amount}} USDT withdrawal submitted'
        },
        info_modal: {
            title: 'Your wallet',
            disconnect: 'Disconnect wallet',
            close: 'Close'
        }
    },

    ui:{
        BottomBar: {
            home: "Home",
            friends: "Friends",
            wallet: "Wallet"
        },
        Progress: {
            reward: 'to reward'
        },
        AppHeader:{
            tooltip: 'Each level brings +0.01$ of income daily.'
        }
    },

    boot: {
        loading: 'Loading',
        splash_subtitle: 'Upgrade your gift to earn more...',

        errors: {
            INIT_DATA_MISSING: 'Telegram did not provide authorization data.',
            AUTH_FAILED: 'Authorization failed.',
            ME_FAILED: 'Failed to load user profile.',
            ASSETS_FAILED: 'Failed to load application assets.',
            NETWORK_ERROR: 'Network error or server unavailable.',
            UNKNOWN_ERROR: 'Unknown error occurred.'
        },

        actions: {
            retry: 'Retry'
        }
    },

    onboarding: {
        intro_title: "Let's see who you'll get…",
        intro_subtitle: 'Tap the gift and wait a moment',
        result_title: 'Congratulations! You received a level 1 Pepe gift 🎉',
        result_subtitle: 'It will generate daily income for you. Upgrade it to earn more.',
        cta: "Let's start"
    }
}