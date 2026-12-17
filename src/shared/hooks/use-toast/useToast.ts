import { toastService } from "@/app/services/toast.service"


export const useToast = () => {
    return {
        toast: toastService.open.bind(toastService),
        closeToast: toastService.close.bind(toastService),
        updateToast: toastService.update.bind(toastService),
        clearToasts: toastService.clear.bind(toastService),
    }
}