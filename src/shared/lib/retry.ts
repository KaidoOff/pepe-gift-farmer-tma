export const retry = async <T>(
    fn: () => Promise<T>,
    attempts = 3,
    delay = 800
): Promise<T> => {

    let lastError: any

    for (let i = 0; i < attempts; i++) {
        try {
            return await fn()
        } catch (err) {
            lastError = err

            if (i < attempts - 1) {
                await new Promise(r => setTimeout(r, delay))
            }
        }
    }

    throw lastError
}