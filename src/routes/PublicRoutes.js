import { jsx as _jsx } from "react/jsx-runtime";
import CommonErrorPage from '../components/404/CommonErrorPage';
import MainLayout from '../pages/BaseLayout';
import Home from '../pages/Home/Home';
export const publicRoutes = [
    {
        path: '/',
        element: _jsx(MainLayout, {}),
        children: [
            {
                index: true,
                element: _jsx(Home, {}),
            },
        ],
    },
    {
        path: '*',
        element: (_jsx(CommonErrorPage, { contentMessage: 'Sorry, the page you are looking for does not exist.', titleError: '404', titleMessage: 'OPS! Page not found' })),
    },
];
