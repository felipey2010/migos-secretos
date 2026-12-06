"use client"

import { FormEvent, useState } from "react"

import { Avatar } from "@/components/ui/avatar"
import type { GroupMessage } from "@/types/group"

type MessageBoardProps = {
  messages: GroupMessage[]
  onSendMessage: (message: string) => boolean
}

export function MessageBoard({ messages, onSendMessage }: MessageBoardProps) {
  const [message, setMessage] = useState("")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (onSendMessage(message)) setMessage("")
  }

  return (
    <div className="flex min-h-110 flex-col rounded-[28px] border border-white/8 bg-white/[.035] p-6">
      <div className="mb-6">
        <h2 className="text-xl font-black tracking-tight">Mural do grupo</h2>
        <p className="mt-1 text-sm text-[#7f899c]">Combine os detalhes sem estragar a surpresa</p>
      </div>

      <div className="flex-1 space-y-5 overflow-auto">
        {messages.length ? (
          messages.map((item, index) => (
            <div key={`${item.author}-${index}`} className="flex gap-3">
              <Avatar name={item.author} className="size-9 bg-[#273044] text-xs" />
              <div>
                <div className="flex items-baseline gap-2">
                  <b className="text-sm">{item.author}</b>
                  <small className="text-xs text-[#626c7e]">{item.time}</small>
                </div>
                <p className="mt-1 rounded-2xl rounded-tl-sm bg-white/6 px-4 py-3 text-sm leading-6 text-[#d7dbe4]">
                  {item.text}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="grid h-full place-items-center text-center text-sm text-[#737d90]">
            Seja a primeira pessoa
            <br />a deixar um recado ✨
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="mt-5 flex gap-2 border-t border-white/8 pt-5">
        <input
          value={message}
          onChange={event => setMessage(event.target.value)}
          placeholder="Escreva um recado..."
          aria-label="Recado"
          className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-[#0b0e16] px-4 text-sm outline-none placeholder:text-[#626b7d] focus:border-[#7657ff]"
        />
        <button
          aria-label="Enviar recado"
          className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#ff6948] text-lg text-[#1a0b07] transition hover:scale-105">
          ➤
        </button>
      </form>
    </div>
  )
}
