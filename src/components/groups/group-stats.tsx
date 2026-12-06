import type { Group } from "@/types/group"

type GroupStatsProps = {
  group: Group
}

export function GroupStats({ group }: GroupStatsProps) {
  const stats = [
    { icon: "👥", value: `${group.members.length} pessoas`, label: "Participantes" },
    { icon: "📅", value: group.date.split(",")[0], label: "Data do encontro" },
    { icon: "💸", value: group.budget, label: "Faixa de valor" },
    { icon: "🎭", value: group.theme, label: "Tema do presente" },
  ]

  return (
    <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map(stat => (
        <div
          key={stat.label}
          className="rounded-3xl border border-white/8 bg-white/[.035] p-5 transition hover:border-white/15 hover:bg-white/5">
          <div className="mb-5 flex size-10 items-center justify-center rounded-xl bg-white/6 text-lg">{stat.icon}</div>
          <p className="truncate text-lg font-black tracking-tight">{stat.value}</p>
          <p className="mt-1 text-sm text-[#7f899c]">{stat.label}</p>
        </div>
      ))}
    </div>
  )
}
