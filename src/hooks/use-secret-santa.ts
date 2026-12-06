"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"

import { STARTER_GROUPS } from "@/data/starter-groups"
import { createGroup, updateGroup } from "@/lib/group-utils"
import { loadStoredGroups, loadStoredUser, saveGroups, saveUser } from "@/lib/local-storage"
import type { CreateGroupInput, Group, ProtectedAction } from "@/types/group"

const NOTICE_DURATION = 3500

export function useSecretSanta() {
  const [groups, setGroups] = useState<Group[]>(STARTER_GROUPS)
  const [activeGroupId, setActiveGroupId] = useState(STARTER_GROUPS[0].id)
  const [user, setUser] = useState<string | null>(null)
  const [isHydrated, setIsHydrated] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)
  const [createGroupOpen, setCreateGroupOpen] = useState(false)
  const [invitationOpen, setInvitationOpen] = useState(false)
  const [pendingAction, setPendingAction] = useState<ProtectedAction | null>(null)
  const [notice, setNotice] = useState("")
  const [inviteCopied, setInviteCopied] = useState(false)
  const noticeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const activeGroup = useMemo(
    () => groups.find(group => group.id === activeGroupId) ?? groups[0],
    [activeGroupId, groups],
  )

  const showNotice = useCallback((message: string, duration = NOTICE_DURATION) => {
    if (noticeTimer.current) clearTimeout(noticeTimer.current)
    setNotice(message)
    noticeTimer.current = setTimeout(() => setNotice(""), duration)
  }, [])

  useEffect(() => {
    const storedUser = loadStoredUser()
    const storedGroups = loadStoredGroups()
    const openedFromInvitation = window.location.hash === "#convite"

    queueMicrotask(() => {
      if (storedUser) setUser(storedUser)
      if (storedGroups?.length) setGroups(storedGroups)
      if (openedFromInvitation) setInvitationOpen(true)
      setIsHydrated(true)
    })

    return () => {
      if (noticeTimer.current) clearTimeout(noticeTimer.current)
    }
  }, [])

  useEffect(() => {
    if (isHydrated) saveGroups(groups)
  }, [groups, isHydrated])

  function requestProtectedAction(action: ProtectedAction) {
    if (user) {
      if (action === "create") setCreateGroupOpen(true)
      else setInvitationOpen(true)
      return
    }

    setPendingAction(action)
    setAuthOpen(true)
  }

  function authenticate(name: string) {
    const normalizedName = name.trim()
    if (!normalizedName) return

    setUser(normalizedName)
    saveUser(normalizedName)
    setAuthOpen(false)
    showNotice(`Que bom ter você aqui, ${normalizedName}!`)

    if (pendingAction === "invite") setInvitationOpen(true)
    if (pendingAction === "create") setCreateGroupOpen(true)
    setPendingAction(null)
  }

  function addGroup(input: CreateGroupInput) {
    const newGroup = createGroup(input, user ?? "Você")
    setGroups(currentGroups => [...currentGroups, newGroup])
    setActiveGroupId(newGroup.id)
    setCreateGroupOpen(false)
    showNotice("Grupo criado! Você já é a pessoa administradora.")
  }

  function acceptInvitation() {
    if (!user) {
      setInvitationOpen(false)
      setPendingAction("invite")
      setAuthOpen(true)
      return
    }

    setGroups(currentGroups =>
      updateGroup(currentGroups, activeGroup.id, group =>
        group.members.includes(user) ? group : { ...group, members: [...group.members, user] },
      ),
    )
    setInvitationOpen(false)
    showNotice("Convite aceito — você entrou no grupo!")
  }

  function postMessage(text: string) {
    const normalizedMessage = text.trim()
    if (!normalizedMessage) return false
    if (!user) {
      setAuthOpen(true)
      return false
    }

    setGroups(currentGroups =>
      updateGroup(currentGroups, activeGroup.id, group => ({
        ...group,
        messages: [...group.messages, { author: user, text: normalizedMessage, time: "agora" }],
      })),
    )
    return true
  }

  async function copyInvitation() {
    await navigator.clipboard?.writeText(`${window.location.origin}/#convite`)
    setInviteCopied(true)
    setTimeout(() => setInviteCopied(false), 2000)
  }

  function drawNames() {
    if (activeGroup.members.length < 3) {
      showNotice("Convide pelo menos 3 pessoas antes de sortear.")
      return
    }

    setGroups(currentGroups =>
      updateGroup(currentGroups, activeGroup.id, group => ({ ...group, drawn: true })),
    )
    showNotice("Sorteio realizado! Cada participante pode ver apenas seu resultado.", 4000)
  }

  return {
    groups,
    activeGroup,
    activeGroupId,
    user,
    notice,
    inviteCopied,
    dialogs: { authOpen, createGroupOpen, invitationOpen },
    actions: {
      setActiveGroupId,
      setAuthOpen,
      setCreateGroupOpen,
      setInvitationOpen,
      requestProtectedAction,
      authenticate,
      addGroup,
      acceptInvitation,
      postMessage,
      copyInvitation,
      drawNames,
      showNotice,
    },
  }
}
