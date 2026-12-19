import { useLocalStorage } from '../../utils/useLocalStorage'
import type { Task } from './utils/taskTypes'

const Home = () => {
  const [tasks, setTasks] = useLocalStorage<Task[]>('tasks', [])

  const addTestTask = () =>
    setTasks((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        text: `Test task ${prev.length + 1}`,
        completed: false,
        createdAt: Date.now(),
      },
    ])

  return (
    <section className='max-w-3xl mx-auto px-4 py-10'>
      <h2 className='text-2xl font-bold'>Tasks: {tasks.length}</h2>

      <button
        onClick={addTestTask}
        className='mt-4 px-4 py-2 bg-blue-600 text-white rounded'
      >
        Add test task
      </button>
      <button
        onClick={() => setTasks([])}
        className='mt-4 ml-3 px-4 py-2 border rounded'
      >
        Clear all
      </button>

      <ul className='mt-4 space-y-1'>
        {tasks.map((t) => (
          <li key={t.id}>{t.text}</li>
        ))}
      </ul>
    </section>
  )
}

export default Home
