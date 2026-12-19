import { useLocalStorage } from '../../utils/useLocalStorage'
import TaskForm from './components/taskForm'
import type { Task } from './utils/taskTypes'

const Home = () => {
  const [tasks, setTasks] = useLocalStorage<Task[]>('tasks', [])

  const addTask = (text: string) =>
    setTasks((prev) => [
      {
        id: crypto.randomUUID(),
        text,
        completed: false,
        createdAt: Date.now(),
      },
      ...prev,
    ])

  return (
    <section className='max-w-3xl mx-auto px-4 py-10'>
      <h2 className='text-2xl font-bold mb-4'>My Tasks ({tasks.length})</h2>

      <TaskForm existingTexts={tasks.map((t) => t.text)} onAdd={addTask} />

      <ul className='mt-6 space-y-2'>
        {tasks.map((t) => (
          <li
            key={t.id}
            className='p-3 bg-white rounded border border-gray-200'
          >
            {t.text}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Home
