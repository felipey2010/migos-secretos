import type { HTMLInputTypeAttribute } from "react"

type FieldProps = {
  label: string
  name: string
  placeholder: string
  type?: HTMLInputTypeAttribute
  required?: boolean
}

export function Field({ label, name, placeholder, type = "text", required = true }: FieldProps) {
  return (
    <label className="block text-sm font-bold text-[#c8ced9]">
      {label}
      <input
        required={required}
        name={name}
        type={type}
        placeholder={placeholder}
        className="mt-2 w-full rounded-2xl border border-white/10 bg-[#0b0e16] px-4 py-3.5 font-normal text-white outline-none placeholder:text-[#566074] focus:border-[#7657ff]"
      />
    </label>
  )
}
