import { useState } from 'react'
import { financeApi } from './finance.api'
import { referralsStore } from '../../entities/referrals/referrals.store'
import { queryClient } from '@/shared/api/queryClient'

export const useReferrals = (perPage = 20) => {
    const [referrals, setReferrals] = useState(referralsStore.referrals)
    const [page, setPage] = useState(referralsStore.page)
    const [totalPages, setTotalPages] = useState(referralsStore.totalPages)
    const [totalReferrals, setTotalReferrals] = useState(referralsStore.totalReferrals || 0)
    const [loading, setLoading] = useState(false)

    const fetchPage = async (pageNumber: number, showLoading = true) => {
        if (showLoading) setLoading(true)

        try {
            const res = await financeApi.referrals(pageNumber, perPage)
            queryClient.setQueryData(['referrals'], res.data.user)

            const newReferrals = res.data.referrals || []
            const total = res.data.pagination.total || 0
            const pages = Math.ceil(total / perPage)

            setReferrals(newReferrals)
            setPage(pageNumber)
            setTotalPages(pages)
            setTotalReferrals(total)

            referralsStore.referrals = newReferrals
            referralsStore.page = pageNumber
            referralsStore.totalPages = pages
            referralsStore.totalReferrals = total

        } catch (e) {
            console.error(e)
        } finally {
            if (showLoading) setLoading(false)
        }
    }

    return { referrals, page, totalPages, totalReferrals, loading, fetchPage }
}