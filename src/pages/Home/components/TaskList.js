import { jsx as _jsx } from "react/jsx-runtime";
import TaskItem from './TaskItem';
const TaskList = ({ tasks, onToggle, onDelete }) => {
    if (tasks.length === 0) {
        return (_jsx("p", { className: 'mt-6 text-center text-gray-500', children: "No tasks yet. Add your first task above." }));
    }
    return (_jsx("ul", { className: 'mt-6 space-y-2', children: tasks.map((task) => (_jsx(TaskItem, { task: task, onToggle: onToggle, onDelete: onDelete }, task.id))) }));
};
export default TaskList;
