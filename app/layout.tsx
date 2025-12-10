import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MSCI Labs - Building the Future of Games, AI, Blockchain & Immersive Tech',
  description: 'A full-stack innovation studio delivering end-to-end products — game development, AI integration, 3D cinematic, event design, and enterprise blockchain solutions.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  )
}

