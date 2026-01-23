import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Menu, Bell, LogOut, User, Sun, Moon } from 'lucide-react';
import Button from '../ui/Button';

const Navbar = ({ toggleSidebar }) => {
    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();

    return (
        <nav className="h-16 px-6 glass-panel flex items-center justify-between sticky top-0 z-40 bg-zinc-900/50 backdrop-blur-xl border-b border-white/10 transition-colors duration-300 dark:bg-zinc-900/50 bg-white/50">
            <div className="flex items-center gap-4">
                <button
                    onClick={toggleSidebar}
                    className="p-2 rounded-lg hover:bg-white/10 text-gray-500 dark:text-gray-300 lg:hidden"
                >
                    <Menu size={24} />
                </button>
                {/* <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-500 dark:text-indigo-400 font-bold text-xl">
                        E
                    </div>
                    <span className="text-xl font-bold bg-gradient-to-r from-gray-800 to-gray-500 dark:from-white dark:to-gray-400 bg-clip-text text-transparent hidden sm:block">
                        EMS Pro--
                    </span>
                </div> */}
            </div>

            <div className="flex items-center gap-4">
                {/* Theme Toggle */}
                <button
                    onClick={toggleTheme}
                    className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                    title="Toggle Theme"
                >
                    {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                </button>

                <button className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white relative">
                    <Bell size={20} />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-[#1a1a1a]"></span>
                </button>

                <div className="h-8 w-[1px] bg-black/10 dark:bg-white/10 mx-1"></div>

                <div className="flex items-center gap-3">
                    <div className="hidden md:block text-right">
                        <p className="text-sm font-medium text-gray-700 dark:text-white">{user?.name || 'User'}</p>
                        <p className="text-xs text-indigo-500 dark:text-indigo-300">{user?.role || 'Guest'}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-indigo-500/20 p-0.5 border border-indigo-500/30 overflow-hidden">
                        <img
                            src={user?.avatar || `https://ui-avatars.com/api/?name=${user?.name || 'User'}`}
                            alt="Profile"
                            className="w-full h-full rounded-full object-cover"
                        />
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
