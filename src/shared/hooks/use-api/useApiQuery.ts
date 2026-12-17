import { useQuery } from '@tanstack/react-query'

export const useApiQuery = (key: any[], fn: () => Promise<any>) => {
    return useQuery({
        queryKey: key,
        queryFn: fn,
    })
}