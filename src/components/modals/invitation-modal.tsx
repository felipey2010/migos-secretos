import { Modal } from "@/components/ui/modal"
import type { Group } from "@/types/group"

type InvitationModalProps = {
  group: Group
  onAccept: () => void
  onClose: () => void
}

export function InvitationModal({ group, onAccept, onClose }: InvitationModalProps) {
  return (
    <Modal onClose={onClose}>
      <div className="mx-auto grid size-16 place-items-center rounded-[22px] bg-[#7657ff]/18 text-3xl">🎁</div>
      <div className="text-center">
        <p className="mt-5 text-sm font-black text-[#c8ff37]">VOCÊ FOI CONVIDADO!</p>
        <h2 className="mt-2 text-3xl font-black tracking-[-.04em]">{group.name}</h2>
        <p className="mt-3 text-sm leading-6 text-[#919bad]">
          Entre para trocar presentes com a turma. O sorteio continua secreto, claro.
        </p>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 rounded-2xl bg-white/4 p-4 text-center">
        <div>
          <b className="block">{group.date.split(",")[0]}</b>
          <small className="text-[#778195]">Encontro</small>
        </div>
        <div className="border-l border-white/10">
          <b className="block">{group.members.length} pessoas</b>
          <small className="text-[#778195]">Confirmadas</small>
        </div>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          className="rounded-2xl border border-white/12 py-3.5 font-bold hover:bg-white/5">
          Agora não
        </button>
        <button
          type="button"
          onClick={onAccept}
          className="rounded-2xl bg-[#c8ff37] py-3.5 font-black text-[#111606] hover:bg-[#d7ff6c]">
          Aceitar convite
        </button>
      </div>
    </Modal>
  )
}
