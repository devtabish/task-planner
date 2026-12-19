import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useNavigate } from 'react-router-dom';
const CommonErrorPage = (props) => {
    const navigate = useNavigate();
    const goBack = () => {
        navigate('/');
    };
    return (_jsx("div", { className: 'col-span-7  mb-10', children: _jsxs("div", { className: ' h-[90vh] rounded-lg w-full flex justify-center items-center text-black flex-col ', children: [_jsx("div", { className: 'gradient_text font-dm_sans font-extrabold min-w-max tracking-widest md:text-9xl text-4xl', children: props.titleError }), _jsx("h2", { className: 'text-[#cfc5bb] font-dm_sans font-extrabold min-w-max tracking-widest md:text-4xl text-2xl uppercase', children: props.titleMessage }), _jsxs("p", { children: [" ", props.contentMessage, " "] }), _jsx("div", { className: 'rounded-lg mt-5 bg-gradient-to-r border border-[#ffffff59] from-[var(--banner-button-firstColor)] to-[var(--banner-button-secondColor)] text-white font-bebas text-base px-10 py-2 cursor-pointer uppercase tracking-widest', onClick: goBack, children: "Go To Home" })] }) }));
};
export default CommonErrorPage;
