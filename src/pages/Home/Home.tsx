import { useLocalStorage } from '../../utils/useLocalStorage'
import TaskForm from './components/taskForm'
import TaskList from './components/TaskList'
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

  const toggleTask = (id: string) =>
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    )

  const deleteTask = (id: string) =>
    setTasks((prev) => prev.filter((t) => t.id !== id))

  const editTask = (id: string, text: string) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, text } : t)))

  return (
    <section className='max-w-3xl mx-auto px-4 py-10'>
      <h2 className='text-2xl font-bold mb-4'>My Tasks ({tasks.length})</h2>

      <TaskForm existingTexts={tasks.map((t) => t.text)} onAdd={addTask} />
      <TaskList
        tasks={tasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onEdit={editTask}
      />
    </section>
  )
}

export default Home
