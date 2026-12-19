import { useState } from 'react'
import type { FormEvent } from 'react'
import { MAX_LENGTH, validateTask } from '../utils/validatetasks'

type Props = {
  existingTexts: string[]
  onAdd: (text: string) => void
}

const TaskForm = ({ existingTexts, onAdd }: Props) => {
  const [input, setInput] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const result = validateTask(input, existingTexts)

    if (result.error) {
      setError(result.error)
      return
    }

    onAdd(result.value)
    setInput('')
    setError('')
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className='flex gap-2'>
        <input
          value={input}
          onChange={(e) => {
            setInput(e.target.value)
            setError('')
          }}
          maxLength={MAX_LENGTH + 20}
          placeholder='Add a new task...'
          aria-label='New task'
          className='flex-1 px-3 py-2 rounded border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500'
        />
        <button
          type='submit'
          className='px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition'
        >
          Add
        </button>
      </div>
      {error && <p className='mt-2 text-sm text-red-500'>{error}</p>}
    </form>
  )
}

export default TaskForm
