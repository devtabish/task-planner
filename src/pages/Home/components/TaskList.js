import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import TaskItem from './TaskItem';
const TaskList = ({ tasks, onToggle, onDelete, onEdit }) => {
    if (tasks.length === 0) {
        return (_jsx("p", { className: 'mt-6 text-center text-gray-500', children: "No tasks yet. Add your first task above." }));
    }
    return (_jsxs("ul", { className: 'mt-6 space-y-2', children: [tasks.map((task) => (_jsx(TaskItem, { task: task, otherTexts: tasks.filter((t) => t.id !== task.id).map((t) => t.text), onToggle: onToggle, onDelete: onDelete, onEdit: onEdit }, task.id))), _jsx("p", { style: { color: 'blue', fontWeight: 'bold' }, children: "LIST TEST" }), _jsx("ul", { className: 'mt-6 space-y-2' })] }));
};
export default TaskList;
