import type { Filter } from '../types'

interface Props {
  filter: Filter
  onFilterChange: (filter: Filter) => void
  activeCount: number
  completedCount: number
  totalCount: number
  onClearCompleted: () => void
  darkMode: boolean
}

const filters: { value: Filter; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'active', label: '진행 중' },
  { value: 'completed', label: '완료' },
]

export default function FilterBar({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
  totalCount,
  onClearCompleted,
  darkMode,
}: Props) {
  const counts: Record<Filter, number> = {
    all: totalCount,
    active: activeCount,
    completed: completedCount,
  }

  return (
    <div className="flex items-center justify-between gap-2">
      <div className={`flex items-center gap-1 p-1 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
        {filters.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => onFilterChange(value)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 flex items-center gap-1.5 ${
              filter === value
                ? 'bg-indigo-500 text-white shadow-sm'
                : darkMode
                ? 'text-gray-400 hover:text-gray-200'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {label}
            {counts[value] > 0 && (
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                filter === value
                  ? 'bg-white/20 text-white'
                  : darkMode
                  ? 'bg-gray-700 text-gray-400'
                  : 'bg-gray-200 text-gray-500'
              }`}>
                {counts[value]}
              </span>
            )}
          </button>
        ))}
      </div>

      {completedCount > 0 && (
        <button
          onClick={onClearCompleted}
          className={`text-xs px-3 py-1.5 rounded-lg transition-all duration-200 ${
            darkMode
              ? 'text-gray-500 hover:text-red-400 hover:bg-red-950'
              : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
          }`}
        >
          완료 삭제
        </button>
      )}
    </div>
  )
}
