import { modalService } from "@/app/services/modal.service"

export const useModal = () => {
  return {
    openModal: modalService.open.bind(modalService),
    closeModal: modalService.close.bind(modalService),
    clearModal: modalService.clear.bind(modalService),
  }
}