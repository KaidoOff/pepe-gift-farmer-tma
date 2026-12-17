const API_URL = import.meta.env.VITE_API_URL

let token: string | null = null

export const setToken = (t: string | null) => {
    token = t
}

export const apiClient = async (
    url: string,
    options: RequestInit = {}
) => {

    let res: Response

    try {

        res = await fetch(`${API_URL}${url}`, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                ...(token ? { Authorization: `Bearer ${token}` } : {}),
                ...options.headers,
            },
        })

    } catch {

        throw new Error('NETWORK_ERROR')
    }

    let data: any = null

    try {
        data = await res.json()
    } catch {}

    if (!res.ok) {
        throw new Error(data?.message || 'API_ERROR')
    }

    return data
}