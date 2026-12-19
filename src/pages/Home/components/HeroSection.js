import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { profile } from '../utils/portfolioData';
const socials = [
    { label: 'GitHub', href: profile.github },
    { label: 'LinkedIn', href: profile.linkedin },
    { label: 'Email', href: `mailto:${profile.email}` },
];
const HeroSection = () => {
    const initials = profile.name
        .split(' ')
        .map((w) => w[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();
    return (_jsx("section", { id: 'hero', className: 'px-6 pt-28 pb-16 md:min-h-screen flex items-center bg-white text-black dark:bg-gray-900 dark:text-white', children: _jsxs("div", { className: 'max-w-6xl mx-auto w-full flex flex-col-reverse md:flex-row items-center justify-between gap-10', children: [_jsxs("div", { className: 'text-center md:text-left', children: [_jsx("p", { className: 'text-blue-600 dark:text-blue-400 font-medium', children: "Hi, my name is" }), _jsx("h1", { className: 'text-4xl sm:text-5xl md:text-6xl font-bold mt-2', children: profile.name }), _jsx("h2", { className: 'text-xl sm:text-2xl md:text-3xl mt-2 text-gray-600 dark:text-gray-300', children: profile.role }), _jsx("p", { className: 'mt-4 max-w-xl text-gray-600 dark:text-gray-400', children: profile.tagline }), _jsxs("div", { className: 'mt-6 flex flex-wrap justify-center md:justify-start gap-3', children: [_jsx("a", { href: profile.resumeUrl, download: true, className: 'px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition', children: "Download Resume" }), _jsx("a", { href: '#contact', className: 'px-5 py-2 border border-blue-600 text-blue-600 dark:text-blue-400 rounded hover:bg-blue-600 hover:text-white dark:hover:text-white transition', children: "Contact Me" })] }), _jsx("div", { className: 'mt-6 flex justify-center md:justify-start gap-5', children: socials.map((s) => (_jsx("a", { href: s.href, target: '_blank', rel: 'noreferrer', className: 'text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 underline-offset-4 hover:underline', children: s.label }, s.label))) })] }), _jsx("div", { className: 'shrink-0', children: _jsx("div", { className: 'w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-5xl md:text-7xl font-bold shadow-lg', children: initials }) })] }) }));
};
export default HeroSection;
