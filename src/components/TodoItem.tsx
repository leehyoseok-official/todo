import { useState, useRef, useEffect } from 'react'
import type { Todo, Priority } from '../types'

interface Props {
  todo: Todo
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onUpdate: (id: string, text: string, priority: Priority, dueDate?: string) => void
  darkMode: boolean
}

const priorityConfig: Record<Priority, { dot: string; badge: string; darkBadge: string }> = {
  high: {
    dot: 'bg-red-500',
    badge: 'text-red-600 bg-red-50',
    darkBadge: 'text-red-400 bg-red-950',
  },
  medium: {
    dot: 'bg-amber-500',
    badge: 'text-amber-600 bg-amber-50',
    darkBadge: 'text-amber-400 bg-amber-950',
  },
  low: {
    dot: 'bg-emerald-500',
    badge: 'text-emerald-600 bg-emerald-50',
    darkBadge: 'text-emerald-400 bg-emerald-950',
  },
}

const priorityLabels: Record<Priority, string> = {
  high: '높음',
  medium: '중간',
  low: '낮음',
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00')
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const diff = Math.floor((date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

  if (diff < 0) return `${Math.abs(diff)}일 지남`
  if (diff === 0) return '오늘'
  if (diff === 1) return '내일'
  if (diff < 7) return `${diff}일 후`

  return date.toLocaleDateString('ko-KR', { month: 'short', day: 'numeric' })
}

function isOverdue(dateStr: string): boolean {
  const date = new Date(dateStr + 'T00:00:00')
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return date < today
}

export default function TodoItem({ todo, onToggle, onDelete, onUpdate, darkMode }: Props) {
  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)
  const [editPriority, setEditPriority] = useState<Priority>(todo.priority)
  const [editDueDate, setEditDueDate] = useState(todo.dueDate || '')
  const [isHovered, setIsHovered] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [isEditing])

  const handleStartEdit = () => {
    setEditText(todo.text)
    setEditPriority(todo.priority)
    setEditDueDate(todo.dueDate || '')
    setIsEditing(true)
  }

  const handleSave = () => {
    if (editText.trim()) {
      onUpdate(todo.id, editText.trim(), editPriority, editDueDate || undefined)
    }
    setIsEditing(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSave()
    if (e.key === 'Escape') {
      setEditText(todo.text)
      setIsEditing(false)
    }
  }

  const p = priorityConfig[todo.priority]
  const overdue = todo.dueDate && !todo.completed && isOverdue(todo.dueDate)

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group rounded-xl border transition-all duration-200 animate-slide-in ${
        todo.completed
          ? darkMode
            ? 'bg-gray-900 border-gray-800'
            : 'bg-gray-50 border-gray-100'
          : darkMode
          ? 'bg-gray-800 border-gray-700 hover:border-gray-600'
          : 'bg-white border-gray-200 hover:border-gray-300 shadow-sm hover:shadow'
      }`}
    >
      {!isEditing ? (
        <div className="flex items-start gap-3 px-4 py-3">
          {/* Checkbox */}
          <button
            onClick={() => onToggle(todo.id)}
            className={`flex-shrink-0 mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
              todo.completed
                ? 'bg-indigo-500 border-indigo-500 text-white'
                : darkMode
                ? 'border-gray-600 hover:border-indigo-400'
                : 'border-gray-300 hover:border-indigo-400'
            }`}
            aria-label={todo.completed ? '미완료로 변경' : '완료로 변경'}
          >
            {todo.completed && (
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
              </svg>
            )}
          </button>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <p
              onDoubleClick={handleStartEdit}
              className={`text-sm leading-relaxed cursor-text ${
                todo.completed
                  ? darkMode
                    ? 'line-through text-gray-600'
                    : 'line-through text-gray-400'
                  : darkMode
                  ? 'text-gray-100'
                  : 'text-gray-800'
              }`}
            >
              {todo.text}
            </p>
            <div className="flex items-center gap-2 mt-1.5 flex-wrap">
              <span className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-md font-medium ${
                darkMode ? p.darkBadge : p.badge
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${p.dot}`}/>
                {priorityLabels[todo.priority]}
              </span>
              {todo.dueDate && (
                <span className={`text-xs flex items-center gap-1 ${
                  overdue
                    ? 'text-red-500'
                    : todo.completed
                    ? darkMode ? 'text-gray-600' : 'text-gray-400'
                    : darkMode ? 'text-gray-500' : 'text-gray-400'
                }`}>
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                  </svg>
                  {formatDate(todo.dueDate)}
                  {overdue && ' ⚠️'}
                </span>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className={`flex items-center gap-1 transition-opacity duration-150 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
            <button
              onClick={handleStartEdit}
              className={`p-1.5 rounded-lg transition-colors duration-150 ${
                darkMode
                  ? 'text-gray-500 hover:text-indigo-400 hover:bg-indigo-950'
                  : 'text-gray-400 hover:text-indigo-500 hover:bg-indigo-50'
              }`}
              aria-label="편집"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
              </svg>
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className={`p-1.5 rounded-lg transition-colors duration-150 ${
                darkMode
                  ? 'text-gray-500 hover:text-red-400 hover:bg-red-950'
                  : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
              }`}
              aria-label="삭제"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
              </svg>
            </button>
          </div>
        </div>
      ) : (
        /* Edit Mode */
        <div className="px-4 py-3 space-y-2">
          <div className="flex items-center gap-3">
            <div className={`flex-shrink-0 w-5 h-5 rounded-full border-2 ${darkMode ? 'border-gray-600' : 'border-gray-300'}`}/>
            <input
              ref={inputRef}
              type="text"
              value={editText}
              onChange={e => setEditText(e.target.value)}
              onKeyDown={handleKeyDown}
              className={`flex-1 text-sm outline-none bg-transparent ${darkMode ? 'text-white' : 'text-gray-900'}`}
            />
          </div>
          <div className={`flex items-center gap-3 pl-8 border-t pt-2 flex-wrap ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
            <div className="flex items-center gap-1">
              {(['low', 'medium', 'high'] as Priority[]).map(p => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setEditPriority(p)}
                  className={`text-xs px-2 py-0.5 rounded-md border font-medium transition-all ${
                    editPriority === p
                      ? darkMode ? priorityConfig[p].darkBadge + ' border-transparent' : priorityConfig[p].badge + ' border-transparent'
                      : darkMode ? 'border-gray-700 text-gray-500' : 'border-gray-200 text-gray-400'
                  }`}
                >
                  {priorityLabels[p]}
                </button>
              ))}
            </div>
            <input
              type="date"
              value={editDueDate}
              onChange={e => setEditDueDate(e.target.value)}
              className={`text-xs px-2 py-0.5 rounded-md border outline-none ml-auto ${
                darkMode
                  ? 'bg-gray-700 border-gray-600 text-gray-300'
                  : 'bg-gray-50 border-gray-200 text-gray-600'
              }`}
            />
            <div className="flex gap-1">
              <button
                onClick={handleSave}
                className="text-xs px-3 py-1 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors font-medium"
              >
                저장
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className={`text-xs px-3 py-1 rounded-lg transition-colors font-medium ${
                  darkMode
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                취소
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
