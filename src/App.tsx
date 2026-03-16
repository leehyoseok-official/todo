import { useState, useEffect, useCallback } from 'react'
import type { Todo, Filter, Priority } from './types'
import TodoForm from './components/TodoForm'
import TodoItem from './components/TodoItem'
import FilterBar from './components/FilterBar'

function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    try {
      const saved = localStorage.getItem('todos')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })
  const [filter, setFilter] = useState<Filter>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode')
    if (saved !== null) return saved === 'true'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  useEffect(() => {
    localStorage.setItem('darkMode', String(darkMode))
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const addTodo = useCallback((text: string, priority: Priority, dueDate?: string) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text: text.trim(),
      completed: false,
      priority,
      dueDate,
      createdAt: new Date().toISOString(),
    }
    setTodos(prev => [newTodo, ...prev])
  }, [])

  const deleteTodo = useCallback((id: string) => {
    setTodos(prev => prev.filter(t => t.id !== id))
  }, [])

  const toggleTodo = useCallback((id: string) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }, [])

  const updateTodo = useCallback((id: string, text: string, priority: Priority, dueDate?: string) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, text, priority, dueDate } : t))
  }, [])

  const clearCompleted = useCallback(() => {
    setTodos(prev => prev.filter(t => !t.completed))
  }, [])

  const filteredTodos = todos.filter(todo => {
    const matchesFilter =
      filter === 'all' ? true :
      filter === 'active' ? !todo.completed :
      todo.completed

    const matchesSearch = searchQuery === '' ||
      todo.text.toLowerCase().includes(searchQuery.toLowerCase())

    return matchesFilter && matchesSearch
  })

  const activeCount = todos.filter(t => !t.completed).length
  const completedCount = todos.filter(t => t.completed).length

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-950' : 'bg-gradient-to-br from-indigo-50 via-white to-purple-50'}`}>
      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className={`text-3xl font-bold tracking-tight ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              <span className="text-indigo-500">✓</span> Todo
            </h1>
            <p className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              {activeCount === 0 ? '모든 할 일 완료!' : `${activeCount}개 남음`}
              {completedCount > 0 && ` · ${completedCount}개 완료`}
            </p>
          </div>
          <button
            onClick={() => setDarkMode(d => !d)}
            className={`p-2.5 rounded-xl transition-all duration-200 ${darkMode
              ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700'
              : 'bg-white text-gray-600 hover:bg-gray-100 shadow-sm border border-gray-200'
            }`}
            aria-label="다크모드 토글"
          >
            {darkMode ? (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd"/>
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"/>
              </svg>
            )}
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <svg className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="할 일 검색..."
            className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm transition-colors duration-200 outline-none border ${
              darkMode
                ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500 focus:border-indigo-500'
                : 'bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:border-indigo-400 shadow-sm'
            }`}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className={`absolute right-3 top-1/2 -translate-y-1/2 ${darkMode ? 'text-gray-500 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          )}
        </div>

        {/* Add Todo Form */}
        <TodoForm onAdd={addTodo} darkMode={darkMode} />

        {/* Filter Bar */}
        <FilterBar
          filter={filter}
          onFilterChange={setFilter}
          activeCount={activeCount}
          completedCount={completedCount}
          totalCount={todos.length}
          onClearCompleted={clearCompleted}
          darkMode={darkMode}
        />

        {/* Todo List */}
        <div className="space-y-2 mt-4 animate-fade-in">
          {filteredTodos.length === 0 ? (
            <div className={`text-center py-16 ${darkMode ? 'text-gray-600' : 'text-gray-400'}`}>
              <div className="text-5xl mb-3">
                {filter === 'completed' ? '🎉' : searchQuery ? '🔍' : '📝'}
              </div>
              <p className="text-sm font-medium">
                {filter === 'completed'
                  ? '완료된 할 일이 없습니다'
                  : searchQuery
                  ? `"${searchQuery}"에 대한 결과 없음`
                  : '할 일을 추가해보세요!'}
              </p>
            </div>
          ) : (
            filteredTodos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onUpdate={updateTodo}
                darkMode={darkMode}
              />
            ))
          )}
        </div>

        {/* Footer */}
        {todos.length > 0 && (
          <p className={`text-center text-xs mt-8 ${darkMode ? 'text-gray-700' : 'text-gray-300'}`}>
            총 {todos.length}개 · {completedCount}개 완료
          </p>
        )}
      </div>
    </div>
  )
}

export default App
