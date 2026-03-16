// app/compare/page.tsx
'use client'
import Link from 'next/link'

export default function ComparePage() {
  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Top bar */}
      <div style={{
        background: '#111',
        color: 'white',
        padding: '8px 20px',
        fontSize: '11px',
        letterSpacing: '0.1em',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexShrink: 0,
      }}>
        <span style={{ color: '#888' }}>⚡  SIDE-BY-SIDE COMPARISON — same prompt, different skill usage</span>
        <Link href="/" style={{ color: '#ff3c00', textDecoration: 'none', textTransform: 'uppercase' }}>← Back</Link>
      </div>

      {/* Split view */}
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2px', background: '#333' }}>
        {/* With Skill */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{
            background: '#0a0a0a',
            color: '#f5f0e8',
            padding: '6px 16px',
            fontSize: '10px',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}>
            <span style={{ color: '#ff3c00' }}>●</span>
            WITH SKILL — frontend-design/SKILL.md
          </div>
          <iframe
            src="/with-skill.html"
            style={{ flex: 1, border: 'none', width: '100%' }}
            title="With Skill"
          />
        </div>

        {/* Without Skill */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{
            background: '#6366f1',
            color: 'white',
            padding: '6px 16px',
            fontSize: '10px',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}>
            <span>●</span>
            WITHOUT SKILL — Claude default
          </div>
          <iframe
            src="/without-skill.html"
            style={{ flex: 1, border: 'none', width: '100%' }}
            title="Without Skill"
          />
        </div>
      </div>
    </div>
  )
}