import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Shield, Zap, Users, BarChart, Sun, Moon } from 'lucide-react';
import Button from '../components/ui/Button';
import LoginModal from '../components/auth/LoginModal';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const LandingPage = () => {
    const [isLoginOpen, setIsLoginOpen] = useState(false);
    const navigate = useNavigate();
    const { theme, toggleTheme } = useTheme();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-[#0f172a] text-slate-900 dark:text-white overflow-x-hidden transition-colors duration-300">
            {/* Navbar */}
            <nav className="fixed w-full z-50 px-6 py-4 glass-panel border-b border-gray-200/50 dark:border-white/5 bg-white/70 dark:bg-slate-900/50 backdrop-blur-md transition-all duration-300">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-indigo-600 dark:bg-indigo-500 flex items-center justify-center font-bold text-white">E</div>
                        <span className="text-xl font-bold text-slate-900 dark:text-white">EMS Pro</span>
                    </div>
                    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-gray-300">
                        <a href="#features" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Features</a>
                        <a href="#pricing" className="hover:text-indigo-600 dark:hover:text-white transition-colors">Pricing</a>
                        <a href="#about" className="hover:text-indigo-600 dark:hover:text-white transition-colors">About</a>
                    </div>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-white/10 text-slate-600 dark:text-gray-300 transition-colors"
                        >
                            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                        <button
                            onClick={() => setIsLoginOpen(true)}
                            className="text-slate-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-white font-medium"
                        >
                            Log In
                        </button>
                        <Button onClick={() => setIsLoginOpen(true)}>
                            Get Started
                        </Button>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <div className="relative pt-32 pb-20 px-6 overflow-hidden">
                {/* Background Gradients */}
                <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-indigo-500/10 dark:bg-indigo-600/20 rounded-full blur-[120px] -z-10" />
                <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-500/10 dark:bg-purple-600/10 rounded-full blur-[100px] -z-10" />

                <div className="max-w-7xl mx-auto text-center relative z-10">
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-300 text-sm font-medium mb-6">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                            </span>
                            v2.0 Now Available
                        </motion.div>

                        <motion.h1
                            variants={itemVariants}
                            className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight text-slate-900 dark:text-white"
                        >
                            The Modern way to <br />
                            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">Manage Your Workforce</span>
                        </motion.h1>

                        <motion.p
                            variants={itemVariants}
                            className="text-xl text-slate-600 dark:text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed"
                        >
                            Streamline HR operations, automate payroll, and boost employee engagement with our intelligent, glassmorphic platform designed for the future of work.
                        </motion.p>

                        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Button size="lg" className="w-full sm:w-auto px-8" onClick={() => setIsLoginOpen(true)}>
                                Start Free Trial <ArrowRight size={20} className="ml-2" />
                            </Button>
                            <Button variant="ghost" size="lg" className="w-full sm:w-auto text-slate-700 dark:text-white hover:bg-slate-200 dark:hover:bg-white/10">
                                View Demo
                            </Button>
                        </motion.div>

                        {/* Dashboard Preview */}
                        <motion.div
                            variants={itemVariants}
                            className="mt-20 relative mx-auto max-w-5xl"
                        >
                            <div className="bg-slate-200/50 dark:bg-slate-900/50 backdrop-blur-xl border border-white/20 dark:border-white/10 rounded-xl shadow-2xl overflow-hidden aspect-video relative group">
                                <img
                                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80"
                                    alt="Dashboard Preview"
                                    className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-100/50 dark:from-slate-900 via-transparent to-transparent"></div>

                                {/* Floating Cards (Mock) */}
                                <motion.div
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 1, duration: 0.8 }}
                                    className="absolute bottom-[-10%] left-[5%] glass-card p-4 rounded-xl flex items-center gap-4 w-64 animate-float hidden md:flex bg-white/80 dark:bg-white/10 shadow-lg"
                                >
                                    <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500 dark:text-emerald-400">
                                        <CheckCircle size={20} />
                                    </div>
                                    <div>
                                        <p className="text-sm text-slate-500 dark:text-gray-400">Payroll Processed</p>
                                        <p className="font-bold text-slate-800 dark:text-white">$142,500.00</p>
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Features Grid */}
            <div className="py-24 px-6 relative bg-slate-100/50 dark:bg-slate-900/50" id="features">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-slate-900 dark:text-white">Everything you need</h2>
                        <p className="text-slate-600 dark:text-gray-400">Powerful features to manage your team effectively</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { icon: Shield, title: 'Secure & Private', desc: 'Enterprise-grade security with role-based access control.' },
                            { icon: Zap, title: 'Lightning Fast', desc: 'Built on modern tech stack for instant page loads and updates.' },
                            { icon: Users, title: 'Employee Centric', desc: 'Self-service portals for employees to manage leaves and profiles.' },
                            { icon: BarChart, title: 'Advanced Analytics', desc: 'Real-time insights into attendance, productivity, and costs.' },
                            { icon: CheckCircle, title: 'Automated Payroll', desc: 'Error-free payroll processing with automated tax calculations.' },
                            { icon: CheckCircle, title: 'Easy Integration', desc: 'Connects seamlessly with your existing tools and workflows.' },
                        ].map((feature, i) => (
                            <div key={i} className="glass-card p-8 rounded-2xl hover:-translate-y-1 transition-transform bg-white/50 dark:bg-white/5 border border-slate-200 dark:border-white/10">
                                <div className="w-12 h-12 rounded-lg bg-indigo-500/10 dark:bg-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-6">
                                    <feature.icon size={24} />
                                </div>
                                <h3 className="text-xl font-semibold mb-3 text-slate-900 dark:text-white">{feature.title}</h3>
                                <p className="text-slate-600 dark:text-gray-400">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="py-12 px-6 border-t border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-slate-950">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-indigo-600 dark:bg-indigo-500/20 flex items-center justify-center text-white dark:text-indigo-400 font-bold">E</div>
                        <span className="font-bold text-slate-800 dark:text-gray-200">EMS Pro</span>
                    </div>
                    <div className="text-slate-500 dark:text-gray-500 text-sm">
                        © 2026 EMS Pro. All rights reserved.
                    </div>
                    <div className="flex gap-6">
                        <a href="#" className="text-slate-500 dark:text-gray-500 hover:text-indigo-600 dark:hover:text-white text-sm">Privacy</a>
                        <a href="#" className="text-slate-500 dark:text-gray-500 hover:text-indigo-600 dark:hover:text-white text-sm">Terms</a>
                    </div>
                </div>
            </footer>

            <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
        </div>
    );
};

export default LandingPage;
