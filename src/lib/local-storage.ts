import type { Group } from "@/types/group"

const STORAGE_KEYS = {
  groups: "migosecreto-groups",
  user: "migosecreto-user",
} as const

export function loadStoredUser() {
  return localStorage.getItem(STORAGE_KEYS.user)
}

export function saveUser(user: string) {
  localStorage.setItem(STORAGE_KEYS.user, user)
}

export function loadStoredGroups(): Group[] | null {
  const storedGroups = localStorage.getItem(STORAGE_KEYS.groups)
  if (!storedGroups) return null

  try {
    return JSON.parse(storedGroups) as Group[]
  } catch {
    return null
  }
}

export function saveGroups(groups: Group[]) {
  localStorage.setItem(STORAGE_KEYS.groups, JSON.stringify(groups))
}
