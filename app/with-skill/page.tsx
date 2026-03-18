// app/with-skill/page.tsx
import Link from 'next/link'
import WithSkillTaskManager from '../components/WithSkillTaskManager'

export default function WithSkillPage() {
  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Banner */}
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
        zIndex: 50,
      }}>
        <span>
          <span style={{ color: '#a855f7', marginRight: '8px' }}>✅</span>
          WITH SKILL — frontend-design/SKILL.md applied
        </span>
        <div style={{ display: 'flex', gap: '20px' }}>
          <Link href="/compare" style={{ color: '#475569', textDecoration: 'none', fontSize: '10px' }}>
            ⚡ Compare
          </Link>
          <Link href="/" style={{ color: '#a855f7', textDecoration: 'none' }}>
            ← Back
          </Link>
        </div>
      </div>
      <div style={{ flex: 1, overflow: 'auto' }}>
        <WithSkillTaskManager />
      </div>
    </div>
  )
}