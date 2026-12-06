import type { MouseEvent, ReactNode } from "react"

type ModalProps = {
  children: ReactNode
  onClose: () => void
}

export function Modal({ children, onClose }: ModalProps) {
  function keepDialogOpen(event: MouseEvent<HTMLDivElement>) {
    event.stopPropagation()
  }

  return (
    <div
      className="fixed inset-0 z-40 grid place-items-center overflow-auto bg-[#05070c]/80 p-4 backdrop-blur-sm"
      onMouseDown={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        className="relative w-full max-w-lg rounded-[30px] border border-white/10 bg-[#151925] p-6 shadow-[0_30px_100px_rgba(0,0,0,.6)] sm:p-8"
        onMouseDown={keepDialogOpen}>
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 grid size-9 place-items-center rounded-full bg-white/7 text-[#a5aec0] hover:bg-white/12"
          aria-label="Fechar">
          ×
        </button>
        {children}
      </div>
    </div>
  )
}
