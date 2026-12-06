"use client"

import { GroupHero } from "@/components/groups/group-hero"
import { GroupStats } from "@/components/groups/group-stats"
import { MessageBoard } from "@/components/groups/message-board"
import { ParticipantsCard } from "@/components/groups/participants-card"
import { AppFooter } from "@/components/layout/app-footer"
import { AppHeader } from "@/components/layout/app-header"
import { GroupSidebar } from "@/components/layout/group-sidebar"
import { AuthModal } from "@/components/modals/auth-modal"
import { CreateGroupModal } from "@/components/modals/create-group-modal"
import { InvitationModal } from "@/components/modals/invitation-modal"
import { Toast } from "@/components/ui/toast"
import { useSecretSanta } from "@/hooks/use-secret-santa"

export function SecretSantaDashboard() {
  const {
    groups,
    activeGroup,
    activeGroupId,
    user,
    notice,
    inviteCopied,
    dialogs,
    actions,
  } = useSecretSanta()

  return (
    <main className="min-h-screen bg-[#080b12] text-white">
      <AppHeader
        user={user}
        onHome={() => actions.setActiveGroupId(groups[0].id)}
        onLogin={() => actions.setAuthOpen(true)}
        onCreateGroup={() => actions.requestProtectedAction("create")}
        onOpenInvitations={() => actions.requestProtectedAction("invite")}
        onShowHelp={() => actions.showNotice("Não há notificações novas por enquanto.")}
        onShowProfile={() => actions.showNotice(`Perfil de ${user}`)}
      />

      <div className="mx-auto grid max-w-360 lg:grid-cols-[260px_1fr]">
        <GroupSidebar
          groups={groups}
          activeGroupId={activeGroupId}
          onSelectGroup={actions.setActiveGroupId}
          onCreateGroup={() => actions.requestProtectedAction("create")}
        />

        <section className="min-w-0 px-5 py-8 lg:px-10 lg:py-10">
          <GroupHero group={activeGroup} />
          <GroupStats group={activeGroup} />

          <div className="grid gap-6 xl:grid-cols-[1.05fr_.95fr]">
            <ParticipantsCard
              group={activeGroup}
              inviteCopied={inviteCopied}
              onCopyInvitation={actions.copyInvitation}
              onDrawNames={actions.drawNames}
            />
            <MessageBoard messages={activeGroup.messages} onSendMessage={actions.postMessage} />
          </div>

          <AppFooter />
        </section>
      </div>

      <Toast message={notice} />

      {dialogs.authOpen && (
        <AuthModal onAuthenticate={actions.authenticate} onClose={() => actions.setAuthOpen(false)} />
      )}
      {dialogs.createGroupOpen && (
        <CreateGroupModal
          onCreateGroup={actions.addGroup}
          onClose={() => actions.setCreateGroupOpen(false)}
        />
      )}
      {dialogs.invitationOpen && (
        <InvitationModal
          group={activeGroup}
          onAccept={actions.acceptInvitation}
          onClose={() => actions.setInvitationOpen(false)}
        />
      )}
    </main>
  )
}
