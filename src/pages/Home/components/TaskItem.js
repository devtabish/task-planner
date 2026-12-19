import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const TaskItem = ({ task, onToggle, onDelete }) => {
    return (_jsxs("li", { className: 'flex items-center gap-3 p-3 bg-white rounded border border-gray-200', children: [_jsx("input", { type: 'checkbox', checked: task.completed, onChange: () => onToggle(task.id), "aria-label": `Mark "${task.text}" as completed`, className: 'w-5 h-5 shrink-0 accent-blue-600 cursor-pointer' }), _jsx("span", { className: `flex-1 min-w-0 break-words ${task.completed ? 'line-through text-gray-400' : 'text-gray-900'}`, children: task.text }), _jsx("button", { onClick: () => onDelete(task.id), "aria-label": `Delete "${task.text}"`, className: 'shrink-0 px-3 py-1 text-sm text-red-600 border border-red-300 rounded hover:bg-red-50 transition', children: "Delete" })] }));
};
export default TaskItem;
