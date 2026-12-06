type ToastProps = {
  message: string
}

export function Toast({ message }: ToastProps) {
  if (!message) return null

  return (
    <div
      role="status"
      className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full border border-white/10 bg-[#202534] px-5 py-3 text-center text-sm font-bold shadow-2xl">
      {message}
    </div>
  )
}
