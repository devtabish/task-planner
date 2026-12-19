import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import type { Task } from '../utils/taskTypes'
import { MAX_LENGTH, validateTask } from '../utils/validatetasks'

type Props = {
  task: Task
  otherTexts: string[]
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string, text: string) => void
}

const TaskItem = ({ task, otherTexts, onToggle, onDelete, onEdit }: Props) => {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(task.text)
  const [error, setError] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isEditing) inputRef.current?.focus()
  }, [isEditing])

  const startEdit = () => {
    setDraft(task.text)
    setError('')
    setIsEditing(true)
  }

  const cancelEdit = () => {
    setIsEditing(false)
    setError('')
  }

  const saveEdit = () => {
    const result = validateTask(draft, otherTexts)
    if (result.error) {
      setError(result.error)
      return
    }
    onEdit(task.id, result.value)
    setIsEditing(false)
    setError('')
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') saveEdit()
    if (e.key === 'Escape') cancelEdit()
  }

  return (
    <li className='p-3 bg-white rounded border border-gray-200'>
      <p style={{ color: 'red', fontWeight: 'bold' }}>ITEM TEST</p>
      <div className='flex flex-wrap items-center gap-3'>
        <input
          type='checkbox'
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          aria-label={`Mark "${task.text}" as completed`}
          className='w-5 h-5 shrink-0 accent-blue-600 cursor-pointer'
        />

        {isEditing ? (
          <>
            <input
              ref={inputRef}
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value)
                setError('')
              }}
              onKeyDown={handleKeyDown}
              maxLength={MAX_LENGTH + 20}
              aria-label='Edit task'
              className='flex-1 min-w-[8rem] px-2 py-1 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500'
            />
            <div className='flex gap-2'>
              <button
                onClick={saveEdit}
                className='px-3 py-1 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded transition'
              >
                Save
              </button>
              <button
                onClick={cancelEdit}
                className='px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 transition'
              >
                Cancel
              </button>
            </div>
          </>
        ) : (
          <>
            <span
              className={`flex-1 min-w-0 break-words ${
                task.completed ? 'line-through text-gray-400' : 'text-gray-900'
              }`}
            >
              {task.text}
            </span>
            <div className='flex gap-2'>
              <button
                onClick={startEdit}
                aria-label={`Edit "${task.text}"`}
                className='px-3 py-1 text-sm text-blue-600 border border-blue-300 rounded hover:bg-blue-50 transition'
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(task.id)}
                aria-label={`Delete "${task.text}"`}
                className='px-3 py-1 text-sm text-red-600 border border-red-300 rounded hover:bg-red-50 transition'
              >
                Delete
              </button>
            </div>
          </>
        )}
      </div>

      {error && <p className='mt-2 text-sm text-red-500'>{error}</p>}
    </li>
  )
}

export default TaskItem
