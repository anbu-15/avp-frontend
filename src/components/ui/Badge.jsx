import React from 'react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

const Badge = ({ children, variant = 'default', className }) => {
    const variants = {
        default: 'bg-gray-500/20 text-gray-300 border-gray-500/30',
        success: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
        warning: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
        danger: 'bg-red-500/20 text-red-300 border-red-500/30',
        info: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
        primary: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
    };

    return (
        <span className={twMerge(
            clsx(
                'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border backdrop-blur-md',
                variants[variant],
                className
            )
        )}>
            {children}
        </span>
    );
};

export default Badge;
