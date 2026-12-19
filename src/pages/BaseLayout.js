import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import MainNavbar from '../components/Header/MainNavbar';
import Footer from '../components/Footer/Footer';
import { Outlet } from 'react-router-dom';
const MainLayout = () => {
    return (_jsxs("div", { className: 'min-h-screen flex flex-col', children: [_jsx(MainNavbar, {}), _jsx("main", { className: 'flex-1 bg-gray-50', children: _jsx(Outlet, {}) }), _jsx(Footer, {})] }));
};
export default MainLayout;
