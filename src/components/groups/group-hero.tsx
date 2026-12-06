import Image from "next/image"

import type { Group } from "@/types/group"

type GroupHeroProps = {
  group: Group
}

export function GroupHero({ group }: GroupHeroProps) {
  return (
    <div className="mb-8 overflow-hidden rounded-4xl border border-white/10 bg-linear-to-br from-[#191d2a] to-[#10131d]">
      <div className="relative grid min-h-67.5 items-center md:grid-cols-[1.15fr_.85fr]">
        <div className="relative z-10 p-7 md:p-10">
          <div className="mb-5 flex flex-wrap gap-2">
            <span className="rounded-full bg-[#c8ff37]/12 px-3 py-1 text-xs font-black text-[#c8ff37]">
              ● EM ORGANIZAÇÃO
            </span>
            <span className="rounded-full bg-white/6 px-3 py-1 text-xs font-bold text-[#a8b1c2]">
              Você administra
            </span>
          </div>
          <p className="mb-1 text-sm font-bold text-[#8c96a9]">Seu próximo amigo secreto</p>
          <h1 className="max-w-xl text-4xl font-black leading-[.98] tracking-tighter md:text-6xl">{group.name}</h1>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-[#b3bbca]">
            <span>◷ {group.date}</span>
            <span>◎ {group.budget}</span>
          </div>
        </div>

        <div className="relative h-62.5 self-end md:h-full">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_45%,rgba(118,87,255,.3),transparent_58%)]" />
          <Image
            src="/images/turma-presente.png"
            alt="Turma de presentes mascotes"
            fill
            priority
            className="object-cover object-[48%_40%] mix-blend-screen"
            sizes="(max-width: 768px) 100vw, 40vw"
          />
        </div>
      </div>
    </div>
  )
}
