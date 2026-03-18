// app/compare/page.tsx
'use client'
import Link from 'next/link'
import WithSkillTaskManager from '../components/WithSkillTaskManager'
import WithoutSkillTaskManager from '../components/WithoutSkillTaskManager'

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
        zIndex: 50,
      }}>
        <span style={{ color: '#64748b' }}>
          ⚡  SIDE-BY-SIDE — same prompt, different skill usage
        </span>
        <Link href="/" style={{ color: '#a855f7', textDecoration: 'none', textTransform: 'uppercase', fontSize: '10px' }}>
          ← Back
        </Link>
      </div>

      {/* Split view */}
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2px', background: '#333', overflow: 'hidden' }}>

        {/* Left — With Skill */}
        <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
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
            flexShrink: 0,
          }}>
            <span style={{ color: '#a855f7' }}>●</span>
            WITH SKILL — frontend-design/SKILL.md
          </div>
          <div style={{ flex: 1, overflow: 'auto' }}>
            <WithSkillTaskManager />
          </div>
        </div>

        {/* Right — Without Skill */}
        <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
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
            flexShrink: 0,
          }}>
            <span>●</span>
            WITHOUT SKILL — Claude default
          </div>
          <div style={{ flex: 1, overflow: 'auto' }}>
            <WithoutSkillTaskManager />
          </div>
        </div>

      </div>
    </div>
  )
}