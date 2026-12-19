import { useState } from 'react'
import { useLocalStorage } from '../../utils/useLocalStorage'
import FilterBadges from './components/FilterBadge'
import TaskForm from './components/taskForm'
import TaskList from './components/TaskList'
import type { Filter, Task } from './utils/taskTypes'
import { isTaskArray } from './utils/taskTypes'
const emptyMessages: Record<Filter, string> = {
  all: 'No tasks yet. Add your first task above.',
  pending: 'No pending tasks. Nice work!',
  completed: 'No completed tasks yet.',
}

const Home = () => {
  const [tasks, setTasks] = useLocalStorage<Task[]>('tasks', [], isTaskArray)
  const [filter, setFilter] = useState<Filter>('all')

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

  const counts: Record<Filter, number> = {
    all: tasks.length,
    pending: tasks.filter((t) => !t.completed).length,
    completed: tasks.filter((t) => t.completed).length,
  }

  const visibleTasks = tasks.filter((t) =>
    filter === 'all' ? true : filter === 'pending' ? !t.completed : t.completed,
  )

  return (
    <section className='max-w-3xl mx-auto px-4 py-10'>
      <h2 className='text-2xl font-bold mb-4'>My Tasks</h2>

      <TaskForm existingTexts={tasks.map((t) => t.text)} onAdd={addTask} />
      <FilterBadges current={filter} counts={counts} onChange={setFilter} />
      <TaskList
        tasks={visibleTasks}
        allTasks={tasks}
        emptyMessage={emptyMessages[filter]}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onEdit={editTask}
      />
    </section>
  )
}

export default Home
