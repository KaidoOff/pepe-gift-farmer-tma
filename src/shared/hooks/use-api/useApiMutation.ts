import { useMutation } from '@tanstack/react-query'
import { useToast } from '@/shared/hooks/useToast'

type Options = {
    loading?: string
    success?: string
    error?: string
}

export const useApiMutation = <TData = any, TVariables = any>(
    fn: (data: TVariables) => Promise<TData>,
    options?: Options
) => {
    const { toast, updateToast } = useToast()

    let toastId: string | null = null

    return useMutation({
        mutationFn: fn,

        onMutate() {
            if (options?.loading) {
                toastId = toast({
                    message: options.loading,
                    type: 'loading',
                })
            }
        },

        onSuccess() {
            if (!toastId) return

            updateToast(toastId, {
                message: options?.success || 'Success',
                type: 'success',
                duration: 3000,
            })
        },

        onError(error: any) {
            if (!toastId) {
                toast({
                    message: options?.error || error.message,
                    type: 'error',
                })
                return
            }

            updateToast(toastId, {
                message: options?.error || error.message,
                type: 'error',
                duration: 4000,
            })
        },
    })
}