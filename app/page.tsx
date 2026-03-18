'use client'
import Link from 'next/link'

export default function Home() {
  return (
    <main style={{
      fontFamily: "'Space Mono', 'Courier New', monospace",
      background: '#0a0a12',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Ambient glows */}
      <div style={{ position:'fixed',top:'-250px',left:'-200px',width:'600px',height:'600px',background:'radial-gradient(circle,rgba(124,58,237,.12) 0%,transparent 65%)',pointerEvents:'none' }} />
      <div style={{ position:'fixed',bottom:'-180px',right:'-180px',width:'500px',height:'500px',background:'radial-gradient(circle,rgba(6,182,212,.09) 0%,transparent 65%)',pointerEvents:'none' }} />

      <div style={{ position:'relative',zIndex:1,textAlign:'center',maxWidth:'600px' }}>
        {/* Eyebrow */}
        <p style={{ fontSize:'10px',letterSpacing:'.18em',textTransform:'uppercase',color:'#475569',marginBottom:'12px' }}>
          Claude · Skills Demo
        </p>

        {/* Logo */}
        <h1 style={{
          fontFamily:"'Syne',Impact,sans-serif",
          fontWeight:800,
          fontSize:'clamp(52px,12vw,96px)',
          letterSpacing:'-0.03em',
          lineHeight:1,
          background:'linear-gradient(120deg,#a855f7 0%,#06b6d4 55%,#f59e0b 100%)',
          WebkitBackgroundClip:'text',
          WebkitTextFillColor:'transparent',
          backgroundClip:'text',
          margin:'0 0 16px',
        }}>
          SKILLS.
        </h1>

        <p style={{ fontSize:'14px',color:'#64748b',marginBottom:'40px',lineHeight:1.6 }}>
          Same prompt. Three views. See exactly what changes when Claude reads a skill.
        </p>

        {/* Buttons */}
        <div style={{ display:'flex',gap:'10px',flexWrap:'wrap',justifyContent:'center',marginBottom:'24px' }}>
          <Link href="/with-skill">
            <button style={{ padding:'14px 28px',background:'#11111e',color:'#f5f0e8',border:'1px solid #353560',fontSize:'12px',fontFamily:'inherit',letterSpacing:'.1em',textTransform:'uppercase',cursor:'pointer' }}>
              ✅ With Skill
            </button>
          </Link>
          <Link href="/without-skill">
            <button style={{ padding:'14px 28px',background:'#6366f1',color:'white',border:'1px solid #6366f1',borderRadius:'6px',fontSize:'12px',fontFamily:'inherit',letterSpacing:'.06em',cursor:'pointer' }}>
              ❌ Without Skill
            </button>
          </Link>
          <Link href="/compare">
            <button style={{ padding:'14px 28px',background:'transparent',color:'#e2e8f0',border:'1px solid #252540',fontSize:'12px',fontFamily:'inherit',letterSpacing:'.08em',textTransform:'uppercase',cursor:'pointer' }}>
              ⚡ Side by Side
            </button>
          </Link>
          <Link href="/tokens">
            <button style={{ padding:'14px 28px',background:'rgba(245,158,11,.08)',color:'#f59e0b',border:'1px solid rgba(245,158,11,.3)',fontSize:'12px',fontFamily:'inherit',letterSpacing:'.08em',textTransform:'uppercase',cursor:'pointer' }}>
              ◈ Token Usage
            </button>
          </Link>
        </div>

        {/* Prompt box */}
        <div style={{ background:'#11111e',border:'1px solid #252540',padding:'16px 24px',maxWidth:'500px',margin:'0 auto',textAlign:'left' }}>
          <div style={{ fontSize:'9px',letterSpacing:'.14em',textTransform:'uppercase',color:'#475569',marginBottom:'6px' }}>
            Prompt used for both versions
          </div>
          <div style={{ fontSize:'12px',color:'#64748b',fontStyle:'italic',lineHeight:1.5 }}>
            "Build a Task Manager UI with add, complete, and delete functionality."
          </div>
        </div>
      </div>
    </main>
  )
}