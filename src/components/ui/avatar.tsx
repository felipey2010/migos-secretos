import { getInitials } from "@/lib/group-utils"

type AvatarProps = {
  name: string
  className?: string
}

export function Avatar({ name, className = "bg-[#273044]" }: AvatarProps) {
  return (
    <span className={`grid shrink-0 place-items-center rounded-full font-black ${className}`}>
      {getInitials(name)}
    </span>
  )
}
