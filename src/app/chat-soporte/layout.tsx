import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Chat de soporte — Klia',
  robots: { index: false, follow: false },
}

export default function ChatSoporteLayout({ children }: { children: React.ReactNode }) {
  return children
}
