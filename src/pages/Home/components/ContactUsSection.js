import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { profile } from '../utils/portfolioData';
const emptyForm = { name: '', email: '', message: '' };
const validate = (v) => {
    const errors = {};
    if (v.name.trim().length < 2)
        errors.name = 'Name must be at least 2 characters';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email))
        errors.email = 'Enter a valid email address';
    if (v.message.trim().length < 10)
        errors.message = 'Message must be at least 10 characters';
    return errors;
};
const ContactUsSection = () => {
    const [open, setOpen] = useState(false);
    const [values, setValues] = useState(emptyForm);
    const [errors, setErrors] = useState({});
    const [sent, setSent] = useState(false);
    const closeModal = () => {
        setOpen(false);
        setValues(emptyForm);
        setErrors({});
        setSent(false);
    };
    // Escape se band ho, aur modal khula ho to background scroll band
    useEffect(() => {
        if (!open)
            return;
        const onKey = (e) => e.key === 'Escape' && closeModal();
        document.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [open]);
    const handleChange = (e) => {
        const { name, value } = e.target;
        setValues((prev) => (Object.assign(Object.assign({}, prev), { [name]: value })));
        setErrors((prev) => (Object.assign(Object.assign({}, prev), { [name]: undefined })));
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        const found = validate(values);
        setErrors(found);
        if (Object.keys(found).length === 0)
            setSent(true);
    };
    const inputClass = 'w-full mt-1 px-3 py-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500';
    return (_jsxs("section", { id: 'contact', className: 'scroll-mt-16 px-6 py-16 bg-gray-50 text-black dark:bg-gray-800 dark:text-white', children: [_jsxs("div", { className: 'max-w-3xl mx-auto text-center', children: [_jsx("h2", { className: 'text-3xl md:text-4xl font-bold', children: "Contact" }), _jsx("div", { className: 'mt-2 mx-auto w-16 h-1 bg-blue-600 rounded' }), _jsx("p", { className: 'mt-6 text-gray-600 dark:text-gray-300', children: "Have a project or opportunity in mind? Send me a message." }), _jsx("button", { onClick: () => setOpen(true), className: 'mt-6 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition', children: "Send a Message" }), _jsx("div", { className: 'mt-6 flex justify-center gap-5 text-gray-600 dark:text-gray-400', children: _jsx("a", { href: `mailto:${profile.email}`, className: 'hover:text-blue-600 dark:hover:text-blue-400', children: profile.email }) })] }), open && (_jsx("div", { className: 'fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60', onClick: closeModal, children: _jsxs("div", { role: 'dialog', "aria-modal": 'true', className: 'w-full max-w-md max-h-[90vh] overflow-y-auto p-6 rounded-lg bg-white dark:bg-gray-900 text-black dark:text-white shadow-xl text-left', onClick: (e) => e.stopPropagation(), children: [_jsxs("div", { className: 'flex items-center justify-between', children: [_jsx("h3", { className: 'text-xl font-semibold', children: sent ? 'Message sent' : 'Send a Message' }), _jsx("button", { onClick: closeModal, "aria-label": 'Close', className: 'text-2xl leading-none', children: "\u2715" })] }), sent ? (_jsxs("div", { className: 'mt-4', children: [_jsxs("p", { className: 'text-gray-600 dark:text-gray-300', children: ["Thanks, ", values.name, "! I will get back to you soon."] }), _jsx("button", { onClick: closeModal, className: 'mt-6 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded', children: "Close" })] })) : (_jsxs("form", { onSubmit: handleSubmit, noValidate: true, className: 'mt-4 space-y-4', children: [_jsxs("div", { children: [_jsx("label", { htmlFor: 'name', className: 'text-sm font-medium', children: "Name" }), _jsx("input", { id: 'name', name: 'name', value: values.name, onChange: handleChange, className: inputClass }), errors.name && (_jsx("p", { className: 'mt-1 text-sm text-red-500', children: errors.name }))] }), _jsxs("div", { children: [_jsx("label", { htmlFor: 'email', className: 'text-sm font-medium', children: "Email" }), _jsx("input", { id: 'email', name: 'email', type: 'email', value: values.email, onChange: handleChange, className: inputClass }), errors.email && (_jsx("p", { className: 'mt-1 text-sm text-red-500', children: errors.email }))] }), _jsxs("div", { children: [_jsx("label", { htmlFor: 'message', className: 'text-sm font-medium', children: "Message" }), _jsx("textarea", { id: 'message', name: 'message', rows: 4, value: values.message, onChange: handleChange, className: inputClass }), errors.message && (_jsx("p", { className: 'mt-1 text-sm text-red-500', children: errors.message }))] }), _jsx("button", { type: 'submit', className: 'w-full px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition', children: "Send" })] }))] }) }))] }));
};
export default ContactUsSection;
