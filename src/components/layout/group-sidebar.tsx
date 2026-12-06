import type { Group } from "@/types/group"

type GroupSidebarProps = {
  groups: Group[]
  activeGroupId: string
  onSelectGroup: (groupId: string) => void
  onCreateGroup: () => void
}

export function GroupSidebar({ groups, activeGroupId, onSelectGroup, onCreateGroup }: GroupSidebarProps) {
  return (
    <aside className="hidden min-h-[calc(100vh-72px)] border-r border-white/8 px-5 py-8 lg:block">
      <div className="mb-4 flex items-center justify-between px-2">
        <p className="text-xs font-black uppercase tracking-[.16em] text-[#778195]">Seus grupos</p>
        <button
          type="button"
          onClick={onCreateGroup}
          className="grid size-7 place-items-center rounded-full bg-white/8 text-lg hover:bg-white/15"
          aria-label="Criar grupo">
          +
        </button>
      </div>

      <div className="space-y-2">
        {groups.map((group, index) => (
          <button
            type="button"
            key={group.id}
            onClick={() => onSelectGroup(group.id)}
            className={`flex w-full items-center gap-3 rounded-2xl p-3 text-left transition ${activeGroupId === group.id ? "bg-white/8 text-white" : "text-[#8993a6] hover:bg-white/4"}`}>
            <span className={`grid size-10 shrink-0 place-items-center rounded-xl text-lg ${index % 2 ? "bg-[#ff6948]/15" : "bg-[#c8ff37]/15"}`}>
              {index % 2 ? "🎉" : "🎄"}
            </span>
            <span className="min-w-0">
              <b className="block truncate text-sm">{group.name}</b>
              <small className="text-xs text-[#697386]">{group.members.length} participantes</small>
            </span>
          </button>
        ))}
      </div>

      <div className="mt-10 rounded-3xl border border-[#7657ff]/25 bg-[#7657ff]/10 p-4">
        <span className="text-2xl">✨</span>
        <p className="mt-3 text-sm font-bold">Dica de migo</p>
        <p className="mt-1 text-xs leading-5 text-[#9fa8bb]">
          Defina o valor sugerido antes do sorteio para ninguém ficar na dúvida.
        </p>
      </div>
    </aside>
  )
}
