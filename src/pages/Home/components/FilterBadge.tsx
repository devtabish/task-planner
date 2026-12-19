import type { Filter } from '../utils/taskTypes'

type Props = {
  current: Filter
  counts: Record<Filter, number>
  onChange: (filter: Filter) => void
}

const options: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'completed', label: 'Completed' },
]

const FilterBadges = ({ current, counts, onChange }: Props) => {
  return (
    <div
      className='mt-6 flex flex-wrap gap-2'
      role='group'
      aria-label='Filter tasks'
    >
      {options.map((o) => {
        const active = current === o.value
        return (
          <button
            key={o.value}
            onClick={() => onChange(o.value)}
            aria-pressed={active}
            className={`px-4 py-1.5 text-sm rounded-full border transition ${
              active
                ? 'bg-blue-600 border-blue-600 text-white'
                : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            {o.label} ({counts[o.value]})
          </button>
        )
      })}
    </div>
  )
}

export default FilterBadges
