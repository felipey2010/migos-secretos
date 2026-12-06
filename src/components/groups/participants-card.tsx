import { Avatar } from "@/components/ui/avatar"
import type { Group } from "@/types/group"

const AVATAR_COLORS = ["bg-[#7657ff]", "bg-[#ff6948]", "bg-[#16c7a1]", "bg-[#e94e9d]"]

type ParticipantsCardProps = {
  group: Group
  inviteCopied: boolean
  onCopyInvitation: () => void
  onDrawNames: () => void
}

export function ParticipantsCard({ group, inviteCopied, onCopyInvitation, onDrawNames }: ParticipantsCardProps) {
  return (
    <div className="rounded-[28px] border border-white/8 bg-white/[.035] p-6">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-black tracking-tight">Turma confirmada</h2>
          <p className="mt-1 text-sm text-[#7f899c]">Todo mundo que aceitou o convite</p>
        </div>
        <button
          type="button"
          onClick={onCopyInvitation}
          className="rounded-full bg-[#c8ff37] px-4 py-2.5 text-sm font-black text-[#101507] transition hover:-translate-y-0.5">
          {inviteCopied ? "Link copiado!" : "+ Convidar"}
        </button>
      </div>

      <div className="space-y-2">
        {group.members.map((member, index) => (
          <div key={`${member}-${index}`} className="flex items-center gap-3 rounded-2xl p-2 hover:bg-white/[.035]">
            <Avatar name={member} className={`size-11 ${AVATAR_COLORS[index % AVATAR_COLORS.length]}`} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold">{member}</p>
              <p className="text-xs text-[#727c8f]">{index === 0 ? "Administrador" : "Participante"}</p>
            </div>
            {index === 0 && (
              <span className="rounded-full bg-[#ffce45]/10 px-2.5 py-1 text-xs font-bold text-[#ffce45]">Dono</span>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 border-t border-white/8 pt-5">
        <button
          type="button"
          onClick={onDrawNames}
          className="w-full rounded-2xl bg-[#7657ff] py-3.5 font-black transition hover:bg-[#896fff]">
          {group.drawn ? "Sorteio realizado ✓" : "Realizar sorteio"}
        </button>
        <p className="mt-3 text-center text-xs text-[#687285]">O resultado é secreto e não pode ser desfeito.</p>
      </div>
    </div>
  )
}
