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
        {/* Fonts used by WithSkillTaskManager */}
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Space+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
        <style>{`
          *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
          html, body { height: 100%; }
          a { color: inherit; }
        `}</style>
      </head>
      <body>{children}</body>
    </html>
  )
}