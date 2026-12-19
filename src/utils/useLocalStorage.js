import { useEffect, useState } from 'react';
export function useLocalStorage(key, initialValue) {
    const [value, setValue] = useState(() => {
        try {
            const saved = localStorage.getItem(key);
            return saved ? JSON.parse(saved) : initialValue;
        }
        catch (_a) {
            return initialValue;
        }
    });
    useEffect(() => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        }
        catch (_a) {
            // storage full ya blocked ho to app chalti rahe
        }
    }, [key, value]);
    return [value, setValue];
}
