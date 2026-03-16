// app/with-skill/page.tsx
'use client'
import Link from 'next/link'

export default function WithSkillPage() {
  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Top banner */}
      <div style={{
        background: '#0a0a0a',
        color: '#f5f0e8',
        padding: '8px 20px',
        fontSize: '11px',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexShrink: 0,
      }}>
        <span>
          <span style={{ color: '#ff3c00', marginRight: '8px' }}>✅</span>
          WITH SKILL — frontend-design/SKILL.md applied
        </span>
        <div style={{ display: 'flex', gap: '20px' }}>
          <Link href="/compare" style={{ color: '#888', textDecoration: 'none', fontSize: '10px' }}>
            ⚡ Compare
          </Link>
          <Link href="/" style={{ color: '#ff3c00', textDecoration: 'none' }}>
            ← Back
          </Link>
        </div>
      </div>
      {/* Content */}
      <iframe
        src="/with-skill.html"
        style={{ flex: 1, border: 'none', width: '100%' }}
        title="With Skill Output"
      />
    </div>
  )
}