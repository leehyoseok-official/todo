import { useState } from 'react'
import type { Priority } from '../types'

interface Props {
  onAdd: (text: string, priority: Priority, dueDate?: string) => void
  darkMode: boolean
}

const priorityConfig: Record<Priority, { label: string; color: string; darkColor: string }> = {
  low: { label: '낮음', color: 'text-emerald-600 bg-emerald-50 border-emerald-200 hover:bg-emerald-100', darkColor: 'text-emerald-400 bg-emerald-950 border-emerald-800 hover:bg-emerald-900' },
  medium: { label: '중간', color: 'text-amber-600 bg-amber-50 border-amber-200 hover:bg-amber-100', darkColor: 'text-amber-400 bg-amber-950 border-amber-800 hover:bg-amber-900' },
  high: { label: '높음', color: 'text-red-600 bg-red-50 border-red-200 hover:bg-red-100', darkColor: 'text-red-400 bg-red-950 border-red-800 hover:bg-red-900' },
}

export default function TodoForm({ onAdd, darkMode }: Props) {
  const [text, setText] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')
  const [dueDate, setDueDate] = useState('')
  const [expanded, setExpanded] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!text.trim()) return
    onAdd(text, priority, dueDate || undefined)
    setText('')
    setDueDate('')
    setPriority('medium')
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setExpanded(false)
      setText('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className={`rounded-xl border transition-all duration-200 overflow-hidden ${
        darkMode
          ? 'bg-gray-800 border-gray-700 focus-within:border-indigo-500'
          : 'bg-white border-gray-200 shadow-sm focus-within:border-indigo-400'
      }`}>
        <div className="flex items-center px-4 py-3 gap-3">
          <button
            type="submit"
            disabled={!text.trim()}
            className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
              text.trim()
                ? 'border-indigo-500 bg-indigo-500 text-white hover:bg-indigo-600'
                : darkMode
                ? 'border-gray-600 text-gray-600'
                : 'border-gray-300 text-gray-300'
            }`}
            aria-label="추가"
          >
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"/>
            </svg>
          </button>
          <input
            type="text"
            value={text}
            onChange={e => setText(e.target.value)}
            onFocus={() => setExpanded(true)}
            onKeyDown={handleKeyDown}
            placeholder="새 할 일 추가..."
            className={`flex-1 text-sm outline-none bg-transparent ${
              darkMode ? 'text-white placeholder-gray-500' : 'text-gray-900 placeholder-gray-400'
            }`}
          />
        </div>

        {expanded && (
          <div className={`px-4 pb-3 border-t flex items-center gap-3 flex-wrap animate-slide-in ${
            darkMode ? 'border-gray-700' : 'border-gray-100'
          }`}>
            <div className="flex items-center gap-1.5">
              <span className={`text-xs font-medium ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>우선순위</span>
              {(Object.keys(priorityConfig) as Priority[]).map(p => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriority(p)}
                  className={`text-xs px-2.5 py-1 rounded-lg border font-medium transition-all duration-150 ${
                    priority === p
                      ? darkMode ? priorityConfig[p].darkColor : priorityConfig[p].color
                      : darkMode
                      ? 'text-gray-500 bg-transparent border-gray-700 hover:border-gray-600'
                      : 'text-gray-400 bg-transparent border-gray-200 hover:border-gray-300'
                  } ${priority === p ? 'ring-1 ring-offset-1 ' + (darkMode ? 'ring-offset-gray-800' : 'ring-offset-white') + (p === 'high' ? ' ring-red-400' : p === 'medium' ? ' ring-amber-400' : ' ring-emerald-400') : ''}`}
                >
                  {priorityConfig[p].label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1.5 ml-auto">
              <span className={`text-xs font-medium ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>마감일</span>
              <input
                type="date"
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className={`text-xs px-2.5 py-1 rounded-lg border outline-none transition-colors ${
                  darkMode
                    ? 'bg-gray-700 border-gray-600 text-gray-300 focus:border-indigo-500'
                    : 'bg-gray-50 border-gray-200 text-gray-600 focus:border-indigo-400'
                }`}
              />
            </div>
          </div>
        )}
      </div>
    </form>
  )
}
