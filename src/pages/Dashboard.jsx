import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import Card from '../components/ui/Card';
import { Users, UserCheck, Clock, TrendingUp, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const StatCard = ({ title, value, icon: Icon, color, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.4 }}
    >
        <Card className="relative overflow-hidden group">
            <div className={`absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity`}>
                <Icon size={64} className={color} />
            </div>
            <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg bg-slate-100 dark:bg-white/5`}>
                    <Icon size={24} className={color} />
                </div>
                <span className="flex items-center text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-500/10 px-2 py-1 rounded-full border border-emerald-200 dark:border-emerald-500/20">
                    +2.5% <TrendingUp size={12} className="ml-1" />
                </span>
            </div>
            <div>
                <h3 className="text-slate-500 dark:text-gray-400 text-sm font-medium mb-1">{title}</h3>
                <p className="text-3xl font-bold text-slate-800 dark:text-white">{value}</p>
            </div>
        </Card>
    </motion.div>
);

const Dashboard = () => {
    const { user } = useAuth();
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            const data = await api.getStats();
            setStats(data);
            setLoading(false);
        };
        fetchStats();
    }, []);

    if (loading) return <div>Loading...</div>; // Ideally a skeleton loader

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Dashboard</h1>
                    <p className="text-slate-500 dark:text-gray-400">Welcome back, {user?.name}</p>
                </div>
                <div className="text-sm text-slate-500 dark:text-gray-400 bg-white/50 dark:bg-white/5 px-4 py-2 rounded-lg border border-slate-200 dark:border-white/10">
                    {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </div>
            </div>

            {/* KPI Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Employees" value={stats?.totalEmployees} icon={Users} color="text-indigo-400" delay={0.1} />
                <StatCard title="Active Now" value={stats?.activeEmployees} icon={UserCheck} color="text-emerald-400" delay={0.2} />
                <StatCard title="On Leave" value={stats?.onLeave} icon={Clock} color="text-amber-400" delay={0.3} />
                <StatCard title="New Joiners" value={stats?.newHires} icon={AlertCircle} color="text-purple-400" delay={0.4} />
            </div>

            {/* Charts Section (Mock) */}
            <div className="grid lg:grid-cols-3 gap-6">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                    className="lg:col-span-2"
                >
                    <Card className="h-full">
                        <h3 className="text-lg font-semibold mb-6">Attendance Overview</h3>
                        <div className="h-64 flex items-end justify-between gap-2 px-4">
                            {[65, 59, 80, 81, 56, 55, 40, 70, 75, 65, 90, 85].map((h, i) => (
                                <div key={i} className="w-full bg-white/5 rounded-t-sm hover:bg-indigo-500/50 transition-colors relative group h-full flex items-end">
                                    <motion.div
                                        initial={{ height: 0 }}
                                        animate={{ height: `${h}%` }}
                                        transition={{ duration: 1, delay: 0.6 + (i * 0.05) }}
                                        className="w-full bg-indigo-500/30 border-t border-indigo-400/50 rounded-t-sm"
                                    >
                                        <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-xs px-2 py-1 rounded">
                                            {h}%
                                        </div>
                                    </motion.div>
                                </div>
                            ))}
                        </div>
                        <div className="flex justify-between mt-4 text-xs text-gray-500 uppercase">
                            <span>Jan</span><span>Dec</span>
                        </div>
                    </Card>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 }}
                >
                    <Card className="h-full">
                        <h3 className="text-lg font-semibold mb-6">Employee Status</h3>
                        <div className="flex flex-col gap-6 items-center justify-center h-64">
                            <div className="relative w-40 h-40">
                                <svg className="w-full h-full transform -rotate-90">
                                    <circle cx="50%" cy="50%" r="70" stroke="currentColor" strokeWidth="15" fill="transparent" className="text-gray-700" />
                                    <circle cx="50%" cy="50%" r="70" stroke="currentColor" strokeWidth="15" fill="transparent" strokeDasharray="440" strokeDashoffset="100" className="text-indigo-500" />
                                    <circle cx="50%" cy="50%" r="70" stroke="currentColor" strokeWidth="15" fill="transparent" strokeDasharray="440" strokeDashoffset="350" className="text-emerald-500" />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                    <span className="text-3xl font-bold">92%</span>
                                    <span className="text-xs text-gray-400">Retention</span>
                                </div>
                            </div>
                            <div className="flex gap-4 text-sm">
                                <div className="flex items-center gap-2">
                                    <span className="w-3 h-3 rounded-full bg-indigo-500"></span> Active
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="w-3 h-3 rounded-full bg-emerald-500"></span> On Leave
                                </div>
                            </div>
                        </div>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
};

export default Dashboard;
