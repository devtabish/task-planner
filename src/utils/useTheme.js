import { useEffect, useState } from 'react';
export const useTheme = () => {
    const [theme, setTheme] = useState(() => {
        const saved = localStorage.getItem('theme');
        return saved !== null && saved !== void 0 ? saved : 'dark';
    });
    useEffect(() => {
        document.documentElement.classList.toggle('dark', theme === 'dark');
        localStorage.setItem('theme', theme);
    }, [theme]);
    const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
    return { theme, toggleTheme };
};
export default useTheme;
