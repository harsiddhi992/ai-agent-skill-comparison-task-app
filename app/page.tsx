// app/page.tsx
// Landing page for the Claude Skills Client Demo

'use client'
import Link from 'next/link'

export default function Home() {
  return (
    <main style={{
      fontFamily: "'DM Mono', 'Courier New', monospace",
      background: '#f5f0e8',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px',
    }}>
      {/* Badge */}
      <div style={{
        fontSize: '10px',
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
        color: '#b8b0a0',
        marginBottom: '12px',
      }}>
        Claude · Skills Demo
      </div>

      {/* Title */}
      <h1 style={{
        fontFamily: "'Bebas Neue', Impact, sans-serif",
        fontSize: 'clamp(52px, 10vw, 96px)',
        letterSpacing: '0.02em',
        color: '#0a0a0a',
        marginBottom: '0',
        lineHeight: 1,
        textAlign: 'center',
      }}>
        SKILL<span style={{ color: '#ff3c00' }}>S.</span>
      </h1>

      {/* Subtitle */}
      <p style={{
        fontSize: '14px',
        color: '#888',
        marginTop: '12px',
        marginBottom: '48px',
        textAlign: 'center',
        maxWidth: '420px',
        lineHeight: 1.6,
      }}>
        Same prompt. Two outputs. See exactly what changes when Claude reads a skill
        before generating your UI.
      </p>

      {/* CTA Buttons */}
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '24px' }}>
        <Link href="/with-skill">
          <button style={{
            padding: '16px 36px',
            background: '#0a0a0a',
            color: '#f5f0e8',
            border: '2px solid #0a0a0a',
            fontSize: '13px',
            fontFamily: 'inherit',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            transition: 'all 0.15s',
          }}
          onMouseEnter={e => { (e.target as HTMLElement).style.background = '#ff3c00'; (e.target as HTMLElement).style.borderColor = '#ff3c00'; }}
          onMouseLeave={e => { (e.target as HTMLElement).style.background = '#0a0a0a'; (e.target as HTMLElement).style.borderColor = '#0a0a0a'; }}
          >
            ✅ With Skill
          </button>
        </Link>

        <Link href="/without-skill">
          <button style={{
            padding: '16px 36px',
            background: '#6366f1',
            color: 'white',
            border: '2px solid #6366f1',
            borderRadius: '8px',
            fontSize: '13px',
            fontFamily: 'inherit',
            letterSpacing: '0.05em',
            cursor: 'pointer',
          }}>
            ❌ Without Skill
          </button>
        </Link>

        <Link href="/compare">
          <button style={{
            padding: '16px 36px',
            background: 'transparent',
            color: '#0a0a0a',
            border: '2px solid #0a0a0a',
            fontSize: '13px',
            fontFamily: 'inherit',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            cursor: 'pointer',
          }}>
            ⚡ Side by Side
          </button>
        </Link>
      </div>

      {/* Prompt used */}
      <div style={{
        background: 'white',
        border: '2px solid #0a0a0a',
        padding: '16px 24px',
        maxWidth: '500px',
        textAlign: 'center',
        marginTop: '8px',
      }}>
        <div style={{ fontSize: '10px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#aaa', marginBottom: '6px' }}>
          Prompt used for both versions
        </div>
        <div style={{ fontSize: '13px', color: '#333', fontStyle: 'italic' }}>
          "Build a Next.js Task Manager UI with add, complete, and delete functionality."
        </div>
      </div>
    </main>
  )
}