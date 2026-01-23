import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Briefcase, Mail, Phone, DollarSign } from 'lucide-react';
import Button from '../ui/Button';
import Input from '../ui/Input';

const EmployeeFormModal = ({ isOpen, onClose, onSubmit, initialData = null }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        designation: '',
        department: 'Engineering',
        salary: '',
        status: 'Active'
    });

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        } else {
            setFormData({
                name: '',
                email: '',
                designation: '',
                department: 'Engineering',
                salary: '',
                status: 'Active'
            });
        }
    }, [initialData, isOpen]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-lg bg-zinc-900/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-6 md:p-8 relative"
                    >
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                        >
                            <X size={20} />
                        </button>

                        <h2 className="text-2xl font-bold text-white mb-6">
                            {initialData ? 'Edit Employee' : 'Add New Employee'}
                        </h2>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <Input
                                label="Full Name"
                                id="name"
                                name="name"
                                icon={User}
                                value={formData.name}
                                onChange={handleChange}
                                required
                                placeholder="e.g. John Doe"
                            />

                            <Input
                                label="Email Address"
                                id="email"
                                name="email"
                                type="email"
                                icon={Mail}
                                value={formData.email}
                                onChange={handleChange}
                                required
                                placeholder="e.g. john@ems.com"
                            />

                            <div className="grid grid-cols-2 gap-4">
                                <Input
                                    label="Designation"
                                    id="designation"
                                    name="designation"
                                    icon={Briefcase}
                                    value={formData.designation}
                                    onChange={handleChange}
                                    required
                                    placeholder="e.g. Developer"
                                />

                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-1.5 ml-1">Department</label>
                                    <div className="relative">
                                        <select
                                            name="department"
                                            value={formData.department}
                                            onChange={handleChange}
                                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 appearance-none"
                                        >
                                            {['Engineering', 'Product', 'Design', 'Human Resources', 'Marketing', 'Sales'].map(d => (
                                                <option key={d} value={d} className="bg-slate-800 text-white">{d}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <Input
                                    label="Salary"
                                    id="salary"
                                    name="salary"
                                    type="number"
                                    icon={DollarSign}
                                    value={formData.salary}
                                    onChange={handleChange}
                                    placeholder="e.g. 50000"
                                />

                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-1.5 ml-1">Status</label>
                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 appearance-none"
                                    >
                                        <option value="Active" className="bg-slate-800">Active</option>
                                        <option value="On Leave" className="bg-slate-800">On Leave</option>
                                        <option value="Inactive" className="bg-slate-800">Inactive</option>
                                    </select>
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 mt-8 pt-4 border-t border-white/10">
                                <Button type="button" variant="ghost" onClick={onClose}>Cancel</Button>
                                <Button type="submit">{initialData ? 'Update Employee' : 'Create Employee'}</Button>
                            </div>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default EmployeeFormModal;
