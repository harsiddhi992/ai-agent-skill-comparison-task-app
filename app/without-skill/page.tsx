// app/without-skill/page.tsx
'use client'
import Link from 'next/link'

export default function WithoutSkillPage() {
  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Top banner */}
      <div style={{
        background: '#6366f1',
        color: 'white',
        padding: '8px 20px',
        fontSize: '11px',
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexShrink: 0,
      }}>
        <span>
          <span style={{ marginRight: '8px' }}>❌</span>
          WITHOUT SKILL — Claude default output, no skill applied
        </span>
        <div style={{ display: 'flex', gap: '20px' }}>
          <Link href="/compare" style={{ color: '#c7d2fe', textDecoration: 'none', fontSize: '10px' }}>
            ⚡ Compare
          </Link>
          <Link href="/" style={{ color: 'white', textDecoration: 'none' }}>
            ← Back
          </Link>
        </div>
      </div>
      {/* Content */}
      <iframe
        src="/without-skill.html"
        style={{ flex: 1, border: 'none', width: '100%' }}
        title="Without Skill Output"
      />
    </div>
  )
}