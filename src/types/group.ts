export type GroupMessage = {
  author: string
  text: string
  time: string
}

export type Group = {
  id: string
  name: string
  date: string
  budget: string
  theme: string
  members: string[]
  messages: GroupMessage[]
  drawn?: boolean
}

export type CreateGroupInput = Pick<Group, "name" | "date" | "budget" | "theme">

export type ProtectedAction = "create" | "invite"
