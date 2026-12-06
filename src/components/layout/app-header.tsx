import { Avatar } from "@/components/ui/avatar"

type AppHeaderProps = {
  user: string | null
  onHome: () => void
  onLogin: () => void
  onCreateGroup: () => void
  onOpenInvitations: () => void
  onShowHelp: () => void
  onShowProfile: () => void
}

export function AppHeader({
  user,
  onHome,
  onLogin,
  onCreateGroup,
  onOpenInvitations,
  onShowHelp,
  onShowProfile,
}: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/8 bg-[#080b12]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-360 items-center justify-between px-5 lg:px-10">
        <button type="button" onClick={onHome} className="flex items-center gap-3" aria-label="Início">
          <span className="grid size-10 place-items-center rounded-[14px] bg-[#c8ff37] text-xl shadow-[0_0_28px_rgba(200,255,55,.2)]">
            🎁
          </span>
          <span className="text-lg font-black tracking-[-0.04em]">
            migo<span className="text-[#c8ff37]">secreto</span>
          </span>
        </button>

        <nav className="hidden items-center gap-7 text-sm text-[#9da6b8] md:flex" aria-label="Principal">
          <button type="button" className="font-semibold text-white">Meus grupos</button>
          <button type="button" onClick={onOpenInvitations} className="transition hover:text-white">Convites</button>
          <button type="button" onClick={onShowHelp} className="transition hover:text-white">Ajuda</button>
        </nav>

        <div className="flex items-center gap-2">
          {user ? (
            <button
              type="button"
              onClick={onShowProfile}
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/4 p-1.5 pr-3 text-sm font-bold">
              <Avatar name={user} className="size-8 bg-[#7657ff] text-xs" />
              <span className="hidden sm:block">{user}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onLogin}
              className="rounded-full border border-white/15 px-4 py-2 text-sm font-bold hover:bg-white/5">
              Entrar
            </button>
          )}
          <button
            type="button"
            onClick={onCreateGroup}
            className="rounded-full bg-[#ff6948] px-4 py-2.5 text-sm font-black text-[#170906] transition hover:-translate-y-0.5 hover:bg-[#ff8064]">
            Criar grupo
          </button>
        </div>
      </div>
    </header>
  )
}
