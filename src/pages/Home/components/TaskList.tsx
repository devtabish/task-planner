import type { Task } from '../utils/taskTypes'
import TaskItem from './TaskItem'

type Props = {
  tasks: Task[]
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string, text: string) => void
}

const TaskList = ({ tasks, onToggle, onDelete, onEdit }: Props) => {
  if (tasks.length === 0) {
    return (
      <p className='mt-6 text-center text-gray-500'>
        No tasks yet. Add your first task above.
      </p>
    )
  }

  return (
    <ul className='mt-6 space-y-2'>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          otherTexts={tasks.filter((t) => t.id !== task.id).map((t) => t.text)}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
      <p style={{ color: 'blue', fontWeight: 'bold' }}>LIST TEST</p>
      <ul className='mt-6 space-y-2'></ul>
    </ul>
  )
}

export default TaskList
