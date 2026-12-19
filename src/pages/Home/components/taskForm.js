import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { MAX_LENGTH, validateTask } from '../utils/validatetasks';
const TaskForm = ({ existingTexts, onAdd }) => {
    const [input, setInput] = useState('');
    const [error, setError] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        const result = validateTask(input, existingTexts);
        if (result.error) {
            setError(result.error);
            return;
        }
        onAdd(result.value);
        setInput('');
        setError('');
    };
    return (_jsxs("form", { onSubmit: handleSubmit, noValidate: true, children: [_jsxs("div", { className: 'flex gap-2', children: [_jsx("input", { value: input, onChange: (e) => {
                            setInput(e.target.value);
                            setError('');
                        }, maxLength: MAX_LENGTH + 20, placeholder: 'Add a new task...', "aria-label": 'New task', className: 'flex-1 px-3 py-2 rounded border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500' }), _jsx("button", { type: 'submit', className: 'px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition', children: "Add" })] }), error && _jsx("p", { className: 'mt-2 text-sm text-red-500', children: error })] }));
};
export default TaskForm;
