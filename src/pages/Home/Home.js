import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { useLocalStorage } from '../../utils/useLocalStorage';
import TaskForm from './components/taskForm';
import TaskList from './components/TaskList';
const Home = () => {
    const [tasks, setTasks] = useLocalStorage('tasks', []);
    const addTask = (text) => setTasks((prev) => [
        {
            id: crypto.randomUUID(),
            text,
            completed: false,
            createdAt: Date.now(),
        },
        ...prev,
    ]);
    const toggleTask = (id) => setTasks((prev) => prev.map((t) => (t.id === id ? Object.assign(Object.assign({}, t), { completed: !t.completed }) : t)));
    const deleteTask = (id) => setTasks((prev) => prev.filter((t) => t.id !== id));
    const editTask = (id, text) => setTasks((prev) => prev.map((t) => (t.id === id ? Object.assign(Object.assign({}, t), { text }) : t)));
    return (_jsxs("section", { className: 'max-w-3xl mx-auto px-4 py-10', children: [_jsxs("h2", { className: 'text-2xl font-bold mb-4', children: ["My Tasks (", tasks.length, ")"] }), _jsx(TaskForm, { existingTexts: tasks.map((t) => t.text), onAdd: addTask }), _jsx(TaskList, { tasks: tasks, onToggle: toggleTask, onDelete: deleteTask, onEdit: editTask })] }));
};
export default Home;
