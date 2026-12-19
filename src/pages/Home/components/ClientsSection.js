import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { clients } from '../utils/clientsSection';
const ClientsSection = () => {
    return (_jsxs("section", { className: 'w-full py-16 bg-[#2f2f2f] text-white px-6 sm:px-16', children: [_jsxs("div", { className: 'text-center mb-10', children: [_jsx("h4", { className: 'text-sm uppercase tracking-widest text-[#c3e92d] font-semibold mb-3', children: "Our Client" }), _jsx("h2", { className: 'text-2xl sm:text-3xl uppercase font-bold mb-6', children: "Running is what we do" })] }), _jsx("div", { className: 'grid grid-cols-2 sm:grid-cols-4 gap-8 text-center', children: clients
                    .reduce((acc, row) => [...acc, ...row], [])
                    .map((client, index) => {
                    const Icon = client.icon;
                    return (_jsxs("div", { className: 'flex flex-col items-center justify-center bg-[#2a2a2a] py-6 rounded-2xl hover:bg-[#353535] hover:scale-105 transition-all duration-300', children: [_jsx("div", { className: 'text-4xl mb-3', children: _jsx(Icon, { className: client.className }) }), _jsx("p", { className: 'text-sm sm:text-base font-semibold', children: client.name })] }, index));
                }) })] }));
};
export default ClientsSection;
