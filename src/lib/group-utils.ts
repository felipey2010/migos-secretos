import type { CreateGroupInput, Group } from "@/types/group"

export function getInitials(name: string) {
  return name.trim().slice(0, 2).toUpperCase()
}

export function createGroup(input: CreateGroupInput, owner: string): Group {
  return {
    id: Math.random().toString(36).slice(2, 8).toUpperCase(),
    name: input.name,
    date: input.date || "Data a combinar",
    budget: input.budget || "Livre",
    theme: input.theme || "Sem tema",
    members: [owner],
    messages: [],
  }
}

export function updateGroup(groups: Group[], groupId: string, update: (group: Group) => Group) {
  return groups.map(group => (group.id === groupId ? update(group) : group))
}
