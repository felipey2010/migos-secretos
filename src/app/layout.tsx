import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Migo Secreto — organize a surpresa",
  description: "Crie grupos, convide a turma e organize seu amigo secreto sem complicação.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
