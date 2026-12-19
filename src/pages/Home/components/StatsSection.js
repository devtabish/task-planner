import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useRef } from 'react';
import { stats } from '../utils/statsSection';
const StatsSection = () => {
    const [animatedNumbers, setAnimatedNumbers] = useState(stats.map(() => 0));
    const hasAnimated = useRef(false);
    const startAnimation = () => {
        if (hasAnimated.current)
            return;
        hasAnimated.current = true;
        const duration = 6000;
        const startTime = performance.now();
        const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = easeOutCubic(progress);
            setAnimatedNumbers(stats.map((stat) => Math.floor(stat.number * easedProgress)));
            if (progress < 1)
                requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
    };
    return (_jsx("section", { className: 'bg-black text-white py-16', onMouseEnter: startAnimation, children: _jsx("div", { className: 'container mx-auto px-10 sm:px-16 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4\r\n       gap-10 text-center', children: stats.map((stat, index) => (_jsxs("div", { className: 'flex flex-col items-center space-y-2', children: [_jsx("div", { className: 'text-[#c3e92d] mb-2', children: _jsx(stat.icon, { size: 50 }) }), ' ', _jsxs("h2", { className: 'text-3xl font-bold', children: [animatedNumbers[index].toLocaleString(), stat.label === 'Miles Run' ? 'KM' : ''] }), _jsx("p", { className: 'text-sm uppercase', children: stat.label })] }, index))) }) }));
};
export default StatsSection;
