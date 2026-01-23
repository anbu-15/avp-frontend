import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Users,
    UserCheck,
    DollarSign,
    Briefcase,
    Calendar,
    Settings,
    User as UserIcon,
    LogOut,
    X
} from 'lucide-react';
import clsx from 'clsx';
import { useAuth } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const Sidebar = ({ isOpen, onClose }) => {
    const { user, logout } = useAuth();
    const location = useLocation();

    const links = [
        { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard, roles: ['ADMIN', 'HR', 'MANAGER', 'EMPLOYEE'] },
        { label: 'Employees', path: '/employees', icon: Users, roles: ['ADMIN', 'HR', 'MANAGER'] },
        { label: 'Attendance', path: '/attendance', icon: UserCheck, roles: ['ADMIN', 'HR', 'EMPLOYEE', 'MANAGER'] },
        { label: 'Payroll', path: '/payroll', icon: DollarSign, roles: ['ADMIN', 'HR'] },
        { label: 'Leaves', path: '/leaves', icon: Calendar, roles: ['ADMIN', 'HR', 'MANAGER', 'EMPLOYEE'] },
        { label: 'Departments', path: '/departments', icon: Briefcase, roles: ['ADMIN'] },
        { label: 'Profile', path: '/profile', icon: UserIcon, roles: ['ADMIN', 'HR', 'MANAGER', 'EMPLOYEE'] },
    ];

    // Restore strict role checking
    const filteredLinks = user ? links.filter(link => link.roles.includes(user.role)) : [];

    const sidebarVariants = {
        open: { x: 0, opacity: 1, transition: { type: 'spring', stiffness: 300, damping: 30 } },
        closed: { x: '-100%', opacity: 0, transition: { type: 'spring', stiffness: 300, damping: 30 } },
    };

    return (
        <>
            {/* Mobile overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
                    />
                )}
            </AnimatePresence>

            {/* Sidebar Container */}
            <motion.aside
                variants={sidebarVariants}
                initial="closed"
                animate={isOpen ? 'open' : 'closed'}
                className={clsx(
                    "fixed inset-y-0 left-0 z-50 w-64 glass-panel border-r border-white/10 lg:!translate-x-0 lg:!opacity-100 lg:static transition-transform duration-300 ease-in-out lg:!block lg:!transform-none",
                    !isOpen && "hidden lg:block lg:w-64"
                )}
            >
                <div className="h-full flex flex-col">
                    <div className="h-16 flex items-center justify-between px-6 border-b border-white/20 dark:border-white/10 flex-shrink-0">
                        <span className="text-xl font-bold text-slate-900 dark:text-white">EMS Pro</span>
                        <button onClick={onClose} className="lg:hidden text-gray-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white">
                            <X size={20} />
                        </button>
                    </div>

                    <div className="p-4 space-y-2 overflow-y-auto flex-1">
                        {filteredLinks.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                onClick={() => { if (window.innerWidth < 1024) onClose(); }}
                                className={({ isActive }) => clsx(
                                    'flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group relative overflow-hidden',
                                    isActive
                                        ? 'bg-indigo-600 shadow-lg shadow-indigo-500/20 text-white'
                                        : 'text-slate-600 dark:text-gray-400 hover:bg-slate-200 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'
                                )}
                            >
                                <link.icon size={20} className={clsx("transition-colors", ({ isActive }) => isActive ? "text-white" : "text-slate-500 dark:text-gray-400 group-hover:text-slate-900 dark:group-hover:text-white")} />
                                <span className="font-medium">{link.label}</span>
                            </NavLink>
                        ))}
                    </div>

                    {/* Logout Section - Pinned to bottom, visible on all screens */}
                    <div className="p-4 border-t border-white/10 mt-auto">
                        <button
                            onClick={logout}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all"
                        >
                            <LogOut size={20} />
                            <span className="font-medium">Logout</span>
                        </button>
                    </div>
                </div>
            </motion.aside>
        </>
    );
};

export default Sidebar;
