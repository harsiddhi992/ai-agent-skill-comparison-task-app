// app/tokens/page.tsx
import Link from 'next/link'
import TokenUsageChart from '../components/Tokenusagechart'

export default function TokensPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <div style={{
        background: '#0f0f1a',
        borderBottom: '1px solid #252540',
        color: '#94a3b8',
        padding: '8px 20px',
        fontSize: '11px',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexShrink: 0,
        position: 'sticky',
        top: 0,
        zIndex: 50,
      }}>
        <span>
          <span style={{ color: '#f59e0b', marginRight: '8px' }}>◈</span>
          Token usage — skill vs no skill
        </span>
        <div style={{ display: 'flex', gap: '20px' }}>
          <Link href="/compare" style={{ color: '#475569', textDecoration: 'none', fontSize: '10px' }}>
            ⚡ Compare UI
          </Link>
          <Link href="/" style={{ color: '#a855f7', textDecoration: 'none' }}>
            ← Back
          </Link>
        </div>
      </div>
      <TokenUsageChart />
    </div>
  )
}