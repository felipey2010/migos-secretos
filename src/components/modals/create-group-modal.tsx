import { FormEvent } from "react"

import { Field } from "@/components/ui/field"
import { Modal } from "@/components/ui/modal"
import type { CreateGroupInput } from "@/types/group"

type CreateGroupModalProps = {
  onCreateGroup: (input: CreateGroupInput) => void
  onClose: () => void
}

export function CreateGroupModal({ onCreateGroup, onClose }: CreateGroupModalProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    onCreateGroup({
      name: String(data.get("groupName") ?? ""),
      date: String(data.get("date") ?? ""),
      budget: String(data.get("budget") ?? ""),
      theme: String(data.get("theme") ?? ""),
    })
  }

  return (
    <Modal onClose={onClose}>
      <span className="text-3xl">🎉</span>
      <h2 className="mt-4 text-3xl font-black tracking-[-.04em]">Novo grupo</h2>
      <p className="mt-2 text-sm text-[#919bad]">Você será a pessoa administradora e poderá convidar a turma.</p>
      <form onSubmit={handleSubmit} className="mt-7 space-y-4">
        <Field label="Nome do grupo" name="groupName" placeholder="Ex: Natal da firma" />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Quando?" name="date" placeholder="21 de dezembro" />
          <Field label="Valor sugerido" name="budget" placeholder="R$ 50 – R$ 100" />
        </div>
        <Field label="Tema (opcional)" name="theme" placeholder="Presentes criativos" required={false} />
        <button className="w-full rounded-2xl bg-[#ff6948] py-4 font-black text-[#1b0a06] hover:bg-[#ff8064]">
          Criar grupo e convidar
        </button>
      </form>
    </Modal>
  )
}
