import { useQuery } from '@tanstack/react-query'
import { userApi } from './user.api'
import { queryClient } from '../../shared/api/queryClient'

export const useUser = () => {

    const query = useQuery({
        queryKey: ['user'],
        queryFn: userApi.me,

        staleTime: 1000 * 60 * 5,
        refetchOnWindowFocus: false,

        initialData: () => queryClient.getQueryData(['user']),
        placeholderData: (prev) => prev
    })

    return {
        user: query.data,
        isLoading: query.isLoading,
    }

}