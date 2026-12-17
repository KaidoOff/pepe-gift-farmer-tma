let cachedReferrals: any[] = []
let cachedPage = 1
let cachedTotalPages = 1

export const referralsStore = {
    referrals: cachedReferrals,
    page: cachedPage,
    totalPages: cachedTotalPages,
}