import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Rowshanara Akhter — Full Stack Developer',
  description: 'Full Stack Web Developer with 5+ years experience in React, Next.js, Node.js, Laravel, Python and more.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
