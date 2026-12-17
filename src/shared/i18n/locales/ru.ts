export const ru = {
    home: {
        upgrade: 'Улучшить',
        upgrade_confirm: 'Подтвердите, для проведения оплаты',
        level_singular: 'уровень',
        level_plural: 'уровней',
        income_label: 'К доходу',
        per_day: 'доход в сутки',
        upgrade_success: 'Вы улучшили подарок до {{level}} уровня',
        cost: 'Стоимость',
        close: 'Закрыть',
        tooltip: 'Вы можете повышать свой уровень, используя USDT или звезды. Сделайте выбор и улучшите свой подарок.',
        starsToast: 'Ожидание...',
        starsMessage: 'Завершите оплату Stars, и ожидайте начисление'
    },

    friends: {
        invite: 'Пригласить друга',
        link_copied: 'Ссылка успешно скопирована',

        percent_bonus: 'За каждый улучшенный уровень друга',
        invited_count: 'Количество приглашенных друзей',

        empty_title: 'Пока тут пусто…',
        empty_subtitle: 'Приглашайте друзей и получайте бонусы',

        list_title: 'Список друзей',
        list_subtitle: 'Приглашайте друзей и получайте бонусы',

        place: 'Друзья',
        income: 'Доход',
        level_short: 'lvl'
    },

    wallet: {
        main: {
            withdraw: 'Вывести',
            deposit: 'Пополнить',
            connect_wallet: 'Подключить кошелeк',
            balance_label: 'Баланс',
            empty_title: 'Пока тут пусто…',
            empty_subtitle: 'Здесь будут отображаться ваши транзакции',
            history_title: 'История транзакций',
            success: 'Успешно',
            pending: 'В процессе',
            failed: 'Отклонено',
            toast_connect: "Кошелек успешно подключен",
            toast_disconnect: "Вы отвязали кошелек от аккаунта"
        },
        deposit: {
            title: 'Пополнение',
            submit: 'Пополнить',
            waiting: 'Ожидаем подтверждение транзакции...',
            success_real: 'Средства успешно зачислены',
            timeout: 'Не удалось подтвердить транзакцию. Попробуйте позже',
            error_required: 'Введите сумму',
            error_invalid: 'Некорректная сумма',
            error_zero: 'Сумма должна быть больше 0',
            toast: 'Баланс пополнен на {{amount}} {{currency}}',
            error_min: 'Минимальный депозит {{min}}',
            conditions_title: 'Условия пополнения',
            conditions_list: {
                min: 'Минимальный депозит {{min}}$',
                hours: 'Зачисляется автоматически на баланс',
                rate: 'Операции происходят в сети TON'
            },
        },
        withdraw: {
            title: 'Вывод',
            submit: 'Вывести',
            min_amount: 'Минимум {{min}} USDT',
            insufficient: 'Недостаточно средств',
            conditions_title: 'Условия вывода',
            conditions_list: {
                min: 'Минимум {{min}} USDT (сеть TON)',
                hours: 'Заявка обрабатывается до {{hours}} рабочих часов',
                rate: 'Комиссия 0% за вывод'
            },
            toast: 'Вывод {{amount}} USDT отправлен'
        },
        info_modal: {
            title: 'Ваш кошелек',
            disconnect: 'Отвязать кошелек',
            close: 'Закрыть'
        }
    },

    ui:{
        BottomBar: {
            home: "Главная",
            friends: "Друзья",
            wallet: "Кошелек"
        },
        Progress: {
            reward: 'до награды'
        },
        AppHeader:{
            tooltip: 'Каждый уровень приносит ежедневно +0.01$ дохода.'
        }
    },

    boot: {
        loading: 'Загрузка',
        splash_subtitle: 'Прокачивайте свой подарок, чтобы заработать больше...',

        errors: {
            INIT_DATA_MISSING: 'Telegram не передал данные авторизации.',
            AUTH_FAILED: 'Не удалось авторизоваться.',
            ME_FAILED: 'Не удалось загрузить профиль.',
            ASSETS_FAILED: 'Не удалось загрузить ресурсы приложения.',
            NETWORK_ERROR: 'Проблема с сетью или сервер недоступен.',
            UNKNOWN_ERROR: 'Произошла неизвестная ошибка.'
        },

        actions: {
            retry: 'Попробовать снова'
        }
    },

    onboarding: {
        intro_title: 'Давай узнаем, кто тебе выпадет…',
        intro_subtitle: 'Нажми на подарок и немного подожди',
        result_title: 'Поздравляем! Вы получили подарок Pepe 1-го уровня 🎉',
        result_subtitle: 'Он будет приносить Вам доход ежедневно. Прокачивайте его, чтобы заработать больше.',
        cta: 'Приступим'
    }
}