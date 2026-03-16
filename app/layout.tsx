// app/layout.tsx
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Claude Skills Demo',
  description: 'With Skill vs Without Skill — Task Manager comparison',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Mono:wght@300;400;500&display=swap" rel="stylesheet" />
        <style>{`
          * { box-sizing: border-box; margin: 0; padding: 0; }
          html, body { height: 100%; }
        `}</style>
      </head>
      <body>{children}</body>
    </html>
  )
}