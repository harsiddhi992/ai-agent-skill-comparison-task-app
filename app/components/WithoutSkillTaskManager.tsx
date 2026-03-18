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

export default function WithoutSkillTaskManager() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks)
  const [input, setInput] = useState('')
  const [nextId, setNextId] = useState(4)

  const done  = tasks.filter(t => t.done).length

  function addTask() {
    const text = input.trim()
    if (!text) return
    setTasks(prev => [...prev, { id: nextId, text, done: false }])
    setNextId(n => n + 1)
    setInput('')
  }

  function toggleTask(id: number) {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }

  function deleteTask(id: number) {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  return (
    <div style={{
      fontFamily: 'Inter, -apple-system, sans-serif',
      background: '#f3f4f6',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
    }}>
      <div style={{
        background: 'white',
        borderRadius: '12px',
        padding: '32px',
        width: '100%',
        maxWidth: '480px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.07)',
      }}>
        <h1 style={{
          fontSize: '24px',
          fontWeight: 700,
          color: '#111827',
          marginBottom: '24px',
          marginTop: 0,
        }}>
          Task Manager
        </h1>

        {/* Input row */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
          <input
            type="text"
            placeholder="Add a new task..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addTask()}
            style={{
              flex: 1,
              padding: '10px 14px',
              border: '1px solid #d1d5db',
              borderRadius: '8px',
              fontSize: '14px',
              outline: 'none',
              fontFamily: 'inherit',
            }}
          />
          <button
            onClick={addTask}
            style={{
              padding: '10px 18px',
              background: '#6366f1',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '14px',
              fontWeight: 500,
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            Add
          </button>
        </div>

        {/* Task list */}
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {tasks.length === 0 ? (
            <li style={{ textAlign: 'center', color: '#9ca3af', fontSize: '14px', padding: '32px 0' }}>
              No tasks yet. Add one above.
            </li>
          ) : (
            tasks.map(task => (
              <li
                key={task.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 16px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  background: '#fff',
                }}
              >
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleTask(task.id)}
                  style={{ width: '16px', height: '16px', accentColor: '#6366f1', cursor: 'pointer' }}
                />
                <span style={{
                  flex: 1,
                  fontSize: '14px',
                  color: task.done ? '#9ca3af' : '#374151',
                  textDecoration: task.done ? 'line-through' : 'none',
                }}>
                  {task.text}
                </span>
                <button
                  onClick={() => deleteTask(task.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#ef4444',
                    cursor: 'pointer',
                    fontSize: '13px',
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontFamily: 'inherit',
                  }}
                >
                  Delete
                </button>
              </li>
            ))
          )}
        </ul>

        {/* Footer counter */}
        <div style={{
          marginTop: '20px',
          fontSize: '12px',
          color: '#9ca3af',
          textAlign: 'right',
        }}>
          {done} of {tasks.length} completed
        </div>
      </div>
    </div>
  )
}