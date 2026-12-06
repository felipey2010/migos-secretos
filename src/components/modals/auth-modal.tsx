import { FormEvent } from "react"

import { Field } from "@/components/ui/field"
import { Modal } from "@/components/ui/modal"

type AuthModalProps = {
  onAuthenticate: (name: string) => void
  onClose: () => void
}

export function AuthModal({ onAuthenticate, onClose }: AuthModalProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    onAuthenticate(String(data.get("name") ?? ""))
  }

  return (
    <Modal onClose={onClose}>
      <span className="grid size-12 place-items-center rounded-2xl bg-[#c8ff37] text-2xl">🔐</span>
      <h2 className="mt-5 text-3xl font-black tracking-[-.04em]">Entre para continuar</h2>
      <p className="mt-2 text-sm leading-6 text-[#919bad]">
        Seu convite está guardado. Crie seu acesso rapidinho e continue de onde parou.
      </p>
      <form onSubmit={handleSubmit} className="mt-7 space-y-4">
        <Field label="Como podemos te chamar?" name="name" placeholder="Seu nome" />
        <Field label="Crie uma senha" name="password" type="password" placeholder="Mínimo de 6 caracteres" />
        <button className="w-full rounded-2xl bg-[#c8ff37] py-4 font-black text-[#121607] hover:bg-[#d5ff67]">
          Entrar ou criar conta
        </button>
      </form>
      <p className="mt-4 text-center text-xs text-[#687285]">Protótipo: qualquer nome e senha funcionam.</p>
    </Modal>
  )
}
