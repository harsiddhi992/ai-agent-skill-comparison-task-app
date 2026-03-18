'use client'

import { useEffect, useRef, useState } from 'react'

const TOKEN_DATA = {
  stackedLayers: [
    { label: 'User Prompt',    withoutSkill: 120, withSkill: 120, color: '#475569' },
    { label: 'System Context', withoutSkill: 700, withSkill: 700, color: '#64748b' },
    { label: 'Skill File',     withoutSkill: 0,   withSkill: 620, color: '#f59e0b' },
  ],
  components: [
    { label: 'User Prompt',        withoutSkill: 120, withSkill: 120  },
    { label: 'System Context',     withoutSkill: 700, withSkill: 700  },
    { label: 'Skill File',         withoutSkill: 0,   withSkill: 620  },
    { label: 'Total Input Tokens', withoutSkill: 820, withSkill: 1440 },
  ],
  stats: [
    { label: 'Skill File Tokens',   value: '620',   sub: 'frontend-design/SKILL.md', color: '#f59e0b' },
    { label: 'With Skill — Total',  value: '1,440', sub: 'input tokens per request',  color: '#a855f7' },
    { label: 'Without Skill',       value: '820',   sub: 'input tokens per request',  color: '#64748b' },
    { label: 'Token Overhead',      value: '+75%',  sub: 'added by the skill file',   color: '#06b6d4' },
  ],
}

declare global { interface Window { Chart: any } }

export default function TokenUsageChart() {
  const stackedRef = useRef<HTMLCanvasElement>(null)
  const groupedRef = useRef<HTMLCanvasElement>(null)
  const donutRef   = useRef<HTMLCanvasElement>(null)
  const built      = useRef(false)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (built.current) return
    built.current = true

    const s = document.createElement('script')
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.js'
    s.onload = () => {
      setLoaded(true)
      setTimeout(buildCharts, 80)
    }
    document.head.appendChild(s)
  }, [])

  function buildCharts() {
    const C = window.Chart
    if (!C) return
    const grid  = 'rgba(255,255,255,0.06)'
    const muted = '#64748b'
    const mono  = "'Space Mono', monospace"
    const tip   = { backgroundColor: '#1a1a2e', borderColor: '#2a2a45', borderWidth: 1, titleColor: '#e2e8f0', bodyColor: '#94a3b8' }

    // Chart 1 — stacked
    if (stackedRef.current) {
      new C(stackedRef.current, {
        type: 'bar',
        data: {
          labels: ['Without Skill', 'With Skill'],
          datasets: TOKEN_DATA.stackedLayers.map(l => ({
            label: l.label,
            data: [l.withoutSkill, l.withSkill],
            backgroundColor: l.color,
            borderWidth: 0,
          })),
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          animation: { duration: 900, easing: 'easeOutQuart' },
          plugins: {
            legend: { display: false },
            tooltip: { ...tip, callbacks: { label: (c: any) => `  ${c.dataset.label}: ${c.parsed.x} tokens` } },
          },
          scales: {
            x: { stacked: true, max: 1700, grid: { color: grid }, ticks: { color: muted, font: { size: 11, family: mono }, callback: (v: any) => v + ' t' }, border: { color: '#252540' } },
            y: { stacked: true, grid: { display: false }, ticks: { color: '#e2e8f0', font: { size: 13, family: mono } }, border: { color: '#252540' } },
          },
        },
      })
    }

    // Chart 2 — grouped
    if (groupedRef.current) {
      new C(groupedRef.current, {
        type: 'bar',
        data: {
          labels: TOKEN_DATA.components.map(c => c.label),
          datasets: [
            { label: 'Without Skill', data: TOKEN_DATA.components.map(c => c.withoutSkill), backgroundColor: '#334155', borderRadius: 3, borderWidth: 0 },
            { label: 'With Skill',    data: TOKEN_DATA.components.map(c => c.withSkill),    backgroundColor: '#7c3aed', borderRadius: 3, borderWidth: 0 },
          ],
        },
        options: {
          indexAxis: 'y',
          responsive: true,
          maintainAspectRatio: false,
          animation: { duration: 1000, easing: 'easeOutQuart' },
          plugins: {
            legend: { display: false },
            tooltip: { ...tip, callbacks: { label: (c: any) => `  ${c.dataset.label}: ${c.parsed.x} tokens` } },
          },
          scales: {
            x: { grid: { color: grid }, ticks: { color: muted, font: { size: 11, family: mono }, callback: (v: any) => v + ' t' }, border: { color: '#252540' } },
            y: { grid: { display: false }, ticks: { color: '#e2e8f0', font: { size: 11, family: mono } }, border: { color: '#252540' } },
          },
        },
      })
    }

    // Chart 3 — donut
    if (donutRef.current) {
      new C(donutRef.current, {
        type: 'doughnut',
        data: {
          labels: ['User Prompt', 'System Context', 'Skill File'],
          datasets: [{ data: [120, 700, 620], backgroundColor: ['#475569', '#64748b', '#f59e0b'], borderColor: '#0d0d1a', borderWidth: 3, hoverOffset: 6 }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '68%',
          animation: { duration: 1000, easing: 'easeOutQuart' },
          plugins: {
            legend: { display: false },
            tooltip: { ...tip, callbacks: { label: (c: any) => `  ${c.label}: ${c.parsed} tokens (${Math.round(c.parsed / 1440 * 100)}%)` } },
          },
        },
      })
    }
  }

  const Loader = () => (
    <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
      {[0, 150, 300].map(d => (
        <span key={d} style={{ width: 6, height: 6, borderRadius: '50%', background: '#7c3aed', display: 'inline-block', animation: `tucPulse 1.2s ease-in-out ${d}ms infinite` }} />
      ))}
    </div>
  )

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Space+Mono:wght@400;700&display=swap');
        @keyframes tucPulse { 0%,100%{opacity:.2;transform:scale(1)} 50%{opacity:1;transform:scale(1.5)} }
        @keyframes tucUp    { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
        .tuc-up  { animation: tucUp .5s ease forwards; }
        .tuc-up2 { animation: tucUp .5s ease .12s forwards; opacity:0; }
        .tuc-up3 { animation: tucUp .5s ease .24s forwards; opacity:0; }
        .tuc-wrap {
          min-height: 100vh;
          background: #0a0a12;
          font-family: 'Space Mono', monospace;
          color: #e2e8f0;
          position: relative;
          overflow-x: hidden;
        }
        .tuc-glow1 { position:fixed;top:-280px;left:-180px;width:660px;height:660px;background:radial-gradient(circle,rgba(124,58,237,.12) 0%,transparent 65%);pointer-events:none;z-index:0; }
        .tuc-glow2 { position:fixed;bottom:-200px;right:-180px;width:580px;height:580px;background:radial-gradient(circle,rgba(6,182,212,.09) 0%,transparent 65%);pointer-events:none;z-index:0; }
        .tuc-inner { position:relative;z-index:1;max-width:860px;margin:0 auto;padding:52px 28px 100px; }

        /* header */
        .tuc-eyebrow { font-size:10px;letter-spacing:.18em;text-transform:uppercase;color:#475569;margin-bottom:10px; }
        .tuc-title {
          font-family:'Syne',sans-serif;font-weight:800;
          font-size:clamp(26px,5vw,44px);line-height:1.1;letter-spacing:-.02em;
          background:linear-gradient(120deg,#a855f7 0%,#06b6d4 60%,#f59e0b 100%);
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
          margin:0 0 12px;
        }
        .tuc-sub { font-size:13px;color:#64748b;line-height:1.6;max-width:560px;margin:0 0 24px; }
        .tuc-hline { height:1px;background:linear-gradient(90deg,#7c3aed,#06b6d4,transparent);opacity:.4;margin-bottom:40px; }

        /* stats */
        .tuc-stats { display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin-bottom:44px; }
        .tuc-stat { background:#11111e;border:1px solid #252540;padding:16px 14px 12px;position:relative;overflow:hidden; }
        .tuc-stat-bar { position:absolute;top:0;left:0;right:0;height:2px; }
        .tuc-stat-lbl { font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:#475569;margin-bottom:6px; }
        .tuc-stat-val { font-family:'Syne',sans-serif;font-weight:800;font-size:28px;line-height:1;margin-bottom:4px; }
        .tuc-stat-sub { font-size:10px;color:#475569; }

        /* section */
        .tuc-sec { margin-bottom:44px; }
        .tuc-sec-head { display:flex;align-items:center;gap:10px;margin-bottom:16px; }
        .tuc-sec-num { font-size:9px;letter-spacing:.14em;color:#475569;border:1px solid #252540;padding:3px 9px;border-radius:100px; }
        .tuc-sec-title { font-size:13px;font-weight:700;color:#e2e8f0;letter-spacing:.02em; }
        .tuc-card { background:#11111e;border:1px solid #252540;padding:22px; }
        .tuc-legend { display:flex;gap:18px;flex-wrap:wrap;margin-bottom:14px; }
        .tuc-leg-item { display:flex;align-items:center;gap:6px;font-size:11px;color:#94a3b8; }
        .tuc-leg-dot { width:10px;height:10px;border-radius:2px;flex-shrink:0; }

        /* donut layout */
        .tuc-donut-grid { display:grid;grid-template-columns:200px 1fr;gap:28px;align-items:center; }
        @media(max-width:520px){ .tuc-donut-grid{grid-template-columns:1fr;} }
        .tuc-donut-canvas { position:relative;width:100%;height:200px; }
        .tuc-donut-center { position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);text-align:center;pointer-events:none; }
        .tuc-donut-cval { font-family:'Syne',sans-serif;font-weight:800;font-size:24px;color:#a855f7;display:block;line-height:1; }
        .tuc-donut-clbl { font-size:9px;color:#475569;letter-spacing:.12em;text-transform:uppercase;display:block;margin-top:3px; }
        .tuc-donut-rows { display:flex;flex-direction:column;gap:12px; }
        .tuc-donut-row { display:flex;align-items:center;gap:10px; }
        .tuc-donut-row-bar { width:8px;height:28px;border-radius:2px;flex-shrink:0; }
        .tuc-donut-row-lbl { font-size:10px;color:#64748b;margin-bottom:2px; }
        .tuc-donut-row-val { font-family:'Syne',sans-serif;font-weight:700;font-size:16px;color:#e2e8f0; }
        .tuc-donut-row-pct { font-size:10px;color:#475569;margin-left:4px; }

        /* insight */
        .tuc-insight { border-left:3px solid #7c3aed;padding:16px 20px;background:#11111e;border-radius:0 4px 4px 0;margin-top:8px; }
        .tuc-insight-title { font-size:10px;font-weight:700;color:#a855f7;letter-spacing:.1em;text-transform:uppercase;margin-bottom:6px; }
        .tuc-insight-body { font-size:12px;color:#64748b;line-height:1.75; }
        .tuc-insight-body strong { color:#94a3b8;font-weight:700; }
      `}</style>

      <div className="tuc-wrap">
        <div className="tuc-glow1" />
        <div className="tuc-glow2" />

        <div className="tuc-inner">

          {/* Header */}
          <div className="tuc-up">
            <p className="tuc-eyebrow">Token Analysis · Task Manager Project</p>
            <h1 className="tuc-title">Token Usage: Skill vs No Skill</h1>
            <p className="tuc-sub">
              Every token Claude reads before generating output — measured for this exact task app.
              The skill file adds overhead. Here is where every token goes.
            </p>
            <div className="tuc-hline" />
          </div>

          {/* Stat Cards */}
          <div className="tuc-stats tuc-up2">
            {TOKEN_DATA.stats.map((s, i) => (
              <div className="tuc-stat" key={i}>
                <div className="tuc-stat-bar" style={{ background: s.color }} />
                <div className="tuc-stat-lbl">{s.label}</div>
                <div className="tuc-stat-val" style={{ color: s.color }}>~{s.value}</div>
                <div className="tuc-stat-sub">{s.sub}</div>
              </div>
            ))}
          </div>

          {/* Chart 1 — Stacked */}
          <div className="tuc-sec tuc-up3">
            <div className="tuc-sec-head">
              <span className="tuc-sec-num">01</span>
              <span className="tuc-sec-title">Stacked token composition per request</span>
            </div>
            <div className="tuc-card">
              <div className="tuc-legend">
                {TOKEN_DATA.stackedLayers.map((l, i) => (
                  <span className="tuc-leg-item" key={i}>
                    <span className="tuc-leg-dot" style={{ background: l.color }} />
                    {l.label}
                  </span>
                ))}
              </div>
              <div style={{ position: 'relative', width: '100%', height: 150 }}>
                {!loaded ? <Loader /> : <canvas ref={stackedRef} />}
              </div>
            </div>
          </div>

          {/* Chart 2 — Grouped */}
          <div className="tuc-sec">
            <div className="tuc-sec-head">
              <span className="tuc-sec-num">02</span>
              <span className="tuc-sec-title">Component-by-component breakdown</span>
            </div>
            <div className="tuc-card">
              <div className="tuc-legend">
                <span className="tuc-leg-item"><span className="tuc-leg-dot" style={{ background: '#334155' }} />Without skill</span>
                <span className="tuc-leg-item"><span className="tuc-leg-dot" style={{ background: '#7c3aed' }} />With skill</span>
              </div>
              <div style={{ position: 'relative', width: '100%', height: 240 }}>
                {!loaded ? <Loader /> : <canvas ref={groupedRef} />}
              </div>
            </div>
          </div>

          {/* Chart 3 — Donut */}
          <div className="tuc-sec">
            <div className="tuc-sec-head">
              <span className="tuc-sec-num">03</span>
              <span className="tuc-sec-title">With-skill token composition (1,440 total)</span>
            </div>
            <div className="tuc-card">
              {!loaded ? (
                <div style={{ height: 200 }}><Loader /></div>
              ) : (
                <div className="tuc-donut-grid">
                  <div className="tuc-donut-canvas">
                    <canvas ref={donutRef} />
                    <div className="tuc-donut-center">
                      <span className="tuc-donut-cval">1,440</span>
                      <span className="tuc-donut-clbl">tokens</span>
                    </div>
                  </div>
                  <div className="tuc-donut-rows">
                    {[
                      { label: 'User Prompt',    val: 120, pct: 8,  color: '#475569' },
                      { label: 'System Context', val: 700, pct: 49, color: '#64748b' },
                      { label: 'Skill File',     val: 620, pct: 43, color: '#f59e0b' },
                    ].map((r, i) => (
                      <div className="tuc-donut-row" key={i}>
                        <div className="tuc-donut-row-bar" style={{ background: r.color }} />
                        <div>
                          <div className="tuc-donut-row-lbl">{r.label}</div>
                          <div>
                            <span className="tuc-donut-row-val">{r.val}</span>
                            <span className="tuc-donut-row-pct">tokens · {r.pct}%</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Insight */}
          <div className="tuc-insight">
            <div className="tuc-insight-title">Key insight</div>
            <p className="tuc-insight-body">
              The skill file adds <strong>~620 tokens — 43% of the total with-skill request</strong>.
              That is a 75% overhead over the base 820-token request.
              Those 620 tokens are what produced every visual difference: Syne font, dark navy background,
              purple/cyan/red palette, animated rows, CSS variable system, progress bar.{' '}
              <strong>For Q&amp;A tasks, skip the skill. For any UI or document output, the overhead pays for itself immediately.</strong>
            </p>
          </div>

        </div>
      </div>
    </>
  )
}