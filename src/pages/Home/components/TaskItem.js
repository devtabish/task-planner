import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { MAX_LENGTH, validateTask } from '../utils/validatetasks';
const TaskItem = ({ task, otherTexts, onToggle, onDelete, onEdit }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [draft, setDraft] = useState(task.text);
    const [error, setError] = useState('');
    const inputRef = useRef(null);
    useEffect(() => {
        var _a;
        if (isEditing)
            (_a = inputRef.current) === null || _a === void 0 ? void 0 : _a.focus();
    }, [isEditing]);
    const startEdit = () => {
        setDraft(task.text);
        setError('');
        setIsEditing(true);
    };
    const cancelEdit = () => {
        setIsEditing(false);
        setError('');
    };
    const saveEdit = () => {
        const result = validateTask(draft, otherTexts);
        if (result.error) {
            setError(result.error);
            return;
        }
        onEdit(task.id, result.value);
        setIsEditing(false);
        setError('');
    };
    const handleKeyDown = (e) => {
        if (e.key === 'Enter')
            saveEdit();
        if (e.key === 'Escape')
            cancelEdit();
    };
    return (_jsxs("li", { className: 'p-3 bg-white rounded border border-gray-200', children: [_jsx("p", { style: { color: 'red', fontWeight: 'bold' }, children: "ITEM TEST" }), _jsxs("div", { className: 'flex flex-wrap items-center gap-3', children: [_jsx("input", { type: 'checkbox', checked: task.completed, onChange: () => onToggle(task.id), "aria-label": `Mark "${task.text}" as completed`, className: 'w-5 h-5 shrink-0 accent-blue-600 cursor-pointer' }), isEditing ? (_jsxs(_Fragment, { children: [_jsx("input", { ref: inputRef, value: draft, onChange: (e) => {
                                    setDraft(e.target.value);
                                    setError('');
                                }, onKeyDown: handleKeyDown, maxLength: MAX_LENGTH + 20, "aria-label": 'Edit task', className: 'flex-1 min-w-[8rem] px-2 py-1 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500' }), _jsxs("div", { className: 'flex gap-2', children: [_jsx("button", { onClick: saveEdit, className: 'px-3 py-1 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded transition', children: "Save" }), _jsx("button", { onClick: cancelEdit, className: 'px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 transition', children: "Cancel" })] })] })) : (_jsxs(_Fragment, { children: [_jsx("span", { className: `flex-1 min-w-0 break-words ${task.completed ? 'line-through text-gray-400' : 'text-gray-900'}`, children: task.text }), _jsxs("div", { className: 'flex gap-2', children: [_jsx("button", { onClick: startEdit, "aria-label": `Edit "${task.text}"`, className: 'px-3 py-1 text-sm text-blue-600 border border-blue-300 rounded hover:bg-blue-50 transition', children: "Edit" }), _jsx("button", { onClick: () => onDelete(task.id), "aria-label": `Delete "${task.text}"`, className: 'px-3 py-1 text-sm text-red-600 border border-red-300 rounded hover:bg-red-50 transition', children: "Delete" })] })] }))] }), error && _jsx("p", { className: 'mt-2 text-sm text-red-500', children: error })] }));
};
export default TaskItem;
