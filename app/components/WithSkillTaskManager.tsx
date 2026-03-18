'use client'

import { useState } from 'react'

interface Task {
  id: number
  text: string
  done: boolean
}

const initialTasks: Task[] = [
  { id: 1, text: 'Design the landing page layout', done: false },
  { id: 2, text: 'Set up Next.js project structure', done: true },
  { id: 3, text: 'Write API integration tests', done: false },
]

export default function WithSkillTaskManager() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [input, setInput] = useState('')
  const [nextId, setNextId] = useState(4)
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  const total = tasks.length
  const done  = tasks.filter(t => t.done).length
  const open  = total - done
  const pct   = total ? Math.round((done / total) * 100) : 0

  function addTask() {
    const text = input.trim()
    if (!text) return
    setTasks(prev => [{ id: nextId, text, done: false }, ...prev])
    setNextId(n => n + 1)
    setInput('')
  }

  function toggleTask(id: number) {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }

  function deleteTask(id: number, e: React.MouseEvent) {
    e.stopPropagation()
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Space+Mono:wght@400;700&display=swap');

        .ws-wrap {
          min-height: 100vh;
          background: #0a0a12;
          font-family: 'Space Mono', monospace;
          position: relative;
          overflow-x: hidden;
        }

        /* Ambient glows */
        .ws-glow-tl {
          position: fixed; top: -250px; left: -200px;
          width: 700px; height: 700px;
          background: radial-gradient(circle, rgba(124,58,237,.13) 0%, transparent 65%);
          pointer-events: none; z-index: 0;
        }
        .ws-glow-br {
          position: fixed; bottom: -200px; right: -180px;
          width: 600px; height: 600px;
          background: radial-gradient(circle, rgba(6,182,212,.10) 0%, transparent 65%);
          pointer-events: none; z-index: 0;
        }
        .ws-glow-mid {
          position: fixed; top: 40%; left: 60%;
          width: 400px; height: 400px;
          background: radial-gradient(circle, rgba(239,68,68,.05) 0%, transparent 65%);
          pointer-events: none; z-index: 0;
        }

        .ws-layout {
          position: relative; z-index: 1;
          max-width: 740px;
          margin: 0 auto;
          padding: 52px 32px 100px;
        }

        /* Header */
        .ws-header { margin-bottom: 44px; }
        .ws-header-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
        }
        .ws-logo {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: clamp(52px, 10vw, 84px);
          letter-spacing: -0.03em;
          line-height: 1;
          background: linear-gradient(120deg, #a855f7 0%, #06b6d4 55%, #f87171 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          filter: drop-shadow(0 0 32px rgba(168,85,247,.25));
        }
        .ws-badge {
          margin-top: 10px;
          font-size: 9px;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #475569;
          border: 1px solid #252540;
          padding: 5px 12px;
          border-radius: 100px;
          background: #11111e;
        }
        .ws-header-line {
          margin-top: 18px;
          height: 1px;
          background: linear-gradient(90deg, #7c3aed 0%, #06b6d4 45%, #ef4444 75%, transparent 100%);
          opacity: .5;
        }

        /* Input zone */
        .ws-add-zone {
          display: flex;
          margin-bottom: 36px;
          border: 1px solid #353560;
          transition: border-color .2s, box-shadow .2s;
        }
        .ws-add-zone:focus-within {
          border-color: #7c3aed;
          box-shadow: 0 0 0 3px rgba(124,58,237,.15), 0 0 24px rgba(124,58,237,.12);
        }
        .ws-input {
          flex: 1;
          padding: 15px 20px;
          font-family: 'Space Mono', monospace;
          font-size: 13px;
          background: #11111e;
          border: none;
          outline: none;
          color: #e2e8f0;
          letter-spacing: .02em;
        }
        .ws-input::placeholder { color: #475569; }
        .ws-add-btn {
          padding: 15px 30px;
          background: linear-gradient(135deg, #7c3aed 0%, #a855f7 100%);
          color: #fff;
          border: none;
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: 14px;
          letter-spacing: .1em;
          cursor: pointer;
          transition: all .2s;
        }
        .ws-add-btn:hover {
          background: linear-gradient(135deg, #0891b2 0%, #22d3ee 100%);
          box-shadow: 0 0 24px rgba(6,182,212,.25);
        }

        /* Stats */
        .ws-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 10px;
          margin-bottom: 28px;
        }
        .ws-stat {
          background: #11111e;
          border: 1px solid #252540;
          padding: 18px 16px 14px;
          position: relative;
          overflow: hidden;
          transition: border-color .2s, box-shadow .2s;
        }
        .ws-stat::after {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
        }
        .ws-stat-total::after { background: linear-gradient(90deg, #7c3aed, #a855f7); }
        .ws-stat-open::after  { background: linear-gradient(90deg, #06b6d4, #22d3ee); }
        .ws-stat-done::after  { background: linear-gradient(90deg, #ef4444, #f87171); }
        .ws-stat:hover { border-color: #353560; }
        .ws-stat-lbl {
          font-size: 9px;
          letter-spacing: .18em;
          text-transform: uppercase;
          color: #475569;
          margin-bottom: 8px;
        }
        .ws-stat-val {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 36px;
          line-height: 1;
        }
        .ws-stat-total .ws-stat-val { color: #a855f7; text-shadow: 0 0 20px rgba(168,85,247,.3); }
        .ws-stat-open  .ws-stat-val { color: #22d3ee; text-shadow: 0 0 20px rgba(6,182,212,.25); }
        .ws-stat-done  .ws-stat-val { color: #f87171; text-shadow: 0 0 20px rgba(239,68,68,.28); }

        /* Task list */
        .ws-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 4px; }

        @keyframes ws-slideIn {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .ws-task {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 15px 18px;
          background: #11111e;
          border: 1px solid #252540;
          border-left: 3px solid transparent;
          cursor: pointer;
          transition: all .18s cubic-bezier(.4,0,.2,1);
          animation: ws-slideIn .25s ease forwards;
        }
        .ws-task:hover {
          background: #181828;
          border-color: rgba(6,182,212,.35);
          border-left-color: #06b6d4;
          transform: translateX(4px);
          box-shadow: 0 2px 20px rgba(6,182,212,.07);
        }
        .ws-task.done {
          opacity: .45;
          border-left-color: #ef4444;
        }

        /* Checkbox */
        .ws-chk {
          width: 19px; height: 19px;
          border: 1.5px solid #353560;
          border-radius: 3px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all .15s;
        }
        .ws-task:hover .ws-chk {
          border-color: #06b6d4;
          box-shadow: 0 0 10px rgba(6,182,212,.25);
        }
        .ws-task.done .ws-chk {
          background: #ef4444;
          border-color: #ef4444;
          box-shadow: 0 0 12px rgba(239,68,68,.28);
        }

        .ws-num {
          font-size: 10px;
          color: #475569;
          letter-spacing: .08em;
          min-width: 24px;
        }
        .ws-text {
          flex: 1;
          font-size: 13px;
          letter-spacing: .015em;
          line-height: 1.5;
          color: #e2e8f0;
          transition: color .15s;
        }
        .ws-task.done .ws-text {
          text-decoration: line-through;
          color: #334155;
        }
        .ws-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #a855f7;
          box-shadow: 0 0 6px rgba(168,85,247,.3);
          flex-shrink: 0;
          opacity: 0;
          transition: opacity .15s;
        }
        .ws-task:hover .ws-dot { opacity: 1; }
        .ws-task.done  .ws-dot { background: #ef4444; box-shadow: 0 0 6px rgba(239,68,68,.3); opacity: 1; }

        .ws-del {
          opacity: 0;
          background: none;
          border: 1px solid transparent;
          color: #f87171;
          font-family: 'Space Mono', monospace;
          font-size: 10px;
          letter-spacing: .08em;
          text-transform: uppercase;
          padding: 4px 10px;
          cursor: pointer;
          border-radius: 2px;
          transition: all .15s;
          flex-shrink: 0;
        }
        .ws-task:hover .ws-del { opacity: 1; border-color: rgba(239,68,68,.3); }
        .ws-del:hover { background: rgba(239,68,68,.1); box-shadow: 0 0 10px rgba(239,68,68,.28); }

        /* Empty state */
        .ws-empty {
          padding: 72px 0;
          text-align: center;
          border: 1px dashed #353560;
        }
        .ws-empty-big {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: 64px;
          letter-spacing: .04em;
          background: linear-gradient(135deg, #a855f7, #06b6d4);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          display: block;
          margin-bottom: 10px;
        }
        .ws-empty-sub {
          font-size: 10px;
          letter-spacing: .14em;
          text-transform: uppercase;
          color: #475569;
        }

        /* Progress */
        .ws-progress-wrap {
          margin-top: 36px;
          padding-top: 20px;
          border-top: 1px solid #252540;
        }
        .ws-progress-meta {
          display: flex;
          justify-content: space-between;
          font-size: 9px;
          letter-spacing: .14em;
          text-transform: uppercase;
          color: #475569;
          margin-bottom: 10px;
        }
        .ws-pct { color: #22d3ee; font-weight: 700; }
        .ws-progress-track {
          height: 3px;
          background: #181828;
          border-radius: 2px;
          overflow: visible;
          position: relative;
        }
        .ws-progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #7c3aed, #22d3ee);
          border-radius: 2px;
          transition: width .5s cubic-bezier(.4,0,.2,1);
          position: relative;
          box-shadow: 0 0 12px rgba(6,182,212,.25);
        }
        .ws-progress-fill::after {
          content: '';
          position: absolute;
          right: -3px; top: -3px;
          width: 9px; height: 9px;
          background: #22d3ee;
          border-radius: 50%;
          box-shadow: 0 0 10px #06b6d4, 0 0 20px rgba(6,182,212,.25);
        }
      `}</style>

      <div className="ws-wrap">
        <div className="ws-glow-tl" />
        <div className="ws-glow-br" />
        <div className="ws-glow-mid" />

        <div className="ws-layout">
          {/* Header */}
          <header className="ws-header">
            <div className="ws-header-top">
              <div className="ws-logo">TASKS.</div>
              <div className="ws-badge">v2.0 · with skill</div>
            </div>
            <div className="ws-header-line" />
          </header>

          {/* Input */}
          <div className="ws-add-zone">
            <input
              className="ws-input"
              type="text"
              placeholder="what needs to be done_"
              maxLength={120}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && addTask()}
            />
            <button className="ws-add-btn" onClick={addTask}>ADD</button>
          </div>

          {/* Stats */}
          <div className="ws-stats">
            <div className="ws-stat ws-stat-total">
              <div className="ws-stat-lbl">Total</div>
              <div className="ws-stat-val">{total}</div>
            </div>
            <div className="ws-stat ws-stat-open">
              <div className="ws-stat-lbl">Open</div>
              <div className="ws-stat-val">{open}</div>
            </div>
            <div className="ws-stat ws-stat-done">
              <div className="ws-stat-lbl">Done</div>
              <div className="ws-stat-val">{done}</div>
            </div>
          </div>

          {/* Task list */}
          <ul className="ws-list">
            {tasks.length === 0 ? (
              <li>
                <div className="ws-empty">
                  <span className="ws-empty-big">VOID</span>
                  <span className="ws-empty-sub">No tasks yet — add one above</span>
                </div>
              </li>
            ) : (
              tasks.map((task, i) => (
                <li
                  key={task.id}
                  className={`ws-task${task.done ? ' done' : ''}`}
                  onClick={() => toggleTask(task.id)}
                  onMouseEnter={() => setHoveredId(task.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <span className="ws-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="ws-chk">
                    {task.done && (
                      <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                        <polyline
                          points="1.5,5.5 4.5,8.5 9.5,2.5"
                          stroke="white"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </span>
                  <span className="ws-text">{task.text}</span>
                  <span className="ws-dot" />
                  <button
                    className="ws-del"
                    onClick={e => deleteTask(task.id, e)}
                  >
                    del
                  </button>
                </li>
              ))
            )}
          </ul>

          {/* Progress */}
          <div className="ws-progress-wrap">
            <div className="ws-progress-meta">
              <span>Progress</span>
              <span className="ws-pct">{pct}%</span>
            </div>
            <div className="ws-progress-track">
              <div
                className="ws-progress-fill"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}