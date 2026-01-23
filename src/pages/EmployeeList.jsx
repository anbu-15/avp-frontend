import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import EmployeeFormModal from '../components/employees/EmployeeFormModal';
import { Search, Plus, Filter, Grid, List, MoreVertical, Trash2, Edit2, Mail, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const EmployeeList = () => {
    const [employees, setEmployees] = useState([]);
    const [viewMode, setViewMode] = useState('table'); // 'table' | 'grid'
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingEmployee, setEditingEmployee] = useState(null);

    useEffect(() => {
        const loadData = async () => {
            const data = await api.getEmployees();
            setEmployees(data);
            setLoading(false);
        };
        loadData();
    }, []);

    const handleCreate = async (data) => {
        const newEmp = await api.createEmployee(data);
        setEmployees([...employees, newEmp]);
    };

    const handleUpdate = async (data) => {
        if (!editingEmployee) return;
        const updatedEmp = await api.updateEmployee(editingEmployee.id, data);
        setEmployees(employees.map(e => e.id === editingEmployee.id ? { ...e, ...updatedEmp } : e));
        setEditingEmployee(null);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this employee?')) {
            await api.deleteEmployee(id);
            setEmployees(employees.filter(e => e.id !== id));
        }
    };

    const openCreateModal = () => {
        setEditingEmployee(null);
        setIsModalOpen(true);
    };

    const openEditModal = (emp) => {
        setEditingEmployee(emp);
        setIsModalOpen(true);
    };

    const filteredEmployees = employees.filter(emp =>
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.designation.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getStatusVariant = (status) => {
        switch (status.toLowerCase()) {
            case 'active': return 'success';
            case 'on leave': return 'warning';
            case 'inactive': return 'danger';
            default: return 'default';
        }
    };

    return (
        <div className="space-y-6">
            {/* Header & Controls */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold">Employees</h1>
                    <p className="text-gray-400 text-sm">Manage your team members</p>
                </div>

                <div className="flex items-center gap-3">
                    <Button variant="primary" className="flex items-center gap-2" onClick={openCreateModal}>
                        <Plus size={18} /> <span className="hidden sm:inline">Add Employee</span>
                    </Button>
                </div>
            </div>

            {/* Filters Bar */}
            <Card className="p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="relative w-full md:w-96">
                    <Input
                        placeholder="Search employees..."
                        icon={Search}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="bg-black/20"
                    />
                </div>
                <div className="flex items-center gap-2 w-full md:w-auto">
                    <Button variant="ghost" className="flex items-center gap-2">
                        <Filter size={18} /> Filter
                    </Button>
                    <div className="h-6 w-[1px] bg-white/10 mx-2"></div>
                    <div className="flex bg-black/20 rounded-lg p-1">
                        <button
                            onClick={() => setViewMode('table')}
                            className={`p-2 rounded-md transition-all ${viewMode === 'table' ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                        >
                            <List size={20} />
                        </button>
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`p-2 rounded-md transition-all ${viewMode === 'grid' ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                        >
                            <Grid size={20} />
                        </button>
                    </div>
                </div>
            </Card>

            {/* Content */}
            {loading ? (
                <div className="text-center py-20">Loading...</div>
            ) : (
                <AnimatePresence mode="wait">
                    {viewMode === 'table' ? (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            key="table"
                        >
                            <Card className="overflow-hidden p-0">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse">
                                        <thead>
                                            <tr className="border-b border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 text-slate-500 dark:text-gray-400 text-sm">
                                                <th className="p-4 font-medium">Employee</th>
                                                <th className="p-4 font-medium">Role</th>
                                                <th className="p-4 font-medium">Department</th>
                                                <th className="p-4 font-medium">Status</th>
                                                <th className="p-4 font-medium text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filteredEmployees.map((emp) => (
                                                <tr key={emp.id} className="border-b border-slate-100 dark:border-white/5 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group">
                                                    <td className="p-4">
                                                        <div className="flex items-center gap-3">
                                                            <img src={emp.avatar} alt={emp.name} className="w-10 h-10 rounded-full object-cover border border-slate-200 dark:border-white/10" />
                                                            <div>
                                                                <p className="font-medium text-slate-900 dark:text-white">{emp.name}</p>
                                                                <p className="text-xs text-slate-500 dark:text-gray-500">{emp.email || 'user@ems.com'}</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="p-4 text-slate-600 dark:text-gray-300">{emp.designation}</td>
                                                    <td className="p-4 text-slate-600 dark:text-gray-300">{emp.department}</td>
                                                    <td className="p-4">
                                                        <Badge variant={getStatusVariant(emp.status)}>{emp.status}</Badge>
                                                    </td>
                                                    <td className="p-4 text-right">
                                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                            <button onClick={() => openEditModal(emp)} className="p-2 hover:bg-slate-200 dark:hover:bg-white/10 rounded-full text-indigo-600 dark:text-indigo-400"><Edit2 size={16} /></button>
                                                            <button onClick={() => handleDelete(emp.id)} className="p-2 hover:bg-red-100 dark:hover:bg-white/10 rounded-full text-red-600 dark:text-red-400"><Trash2 size={16} /></button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </Card>
                        </motion.div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            key="grid"
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                        >
                            {filteredEmployees.map((emp) => (
                                <Card key={emp.id} hover className="flex flex-col items-center text-center pt-8 pb-6 relative group">
                                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                                        <button onClick={() => openEditModal(emp)} className="p-2 bg-black/40 hover:bg-indigo-500 rounded-full text-white transition-colors"><Edit2 size={14} /></button>
                                        <button onClick={() => handleDelete(emp.id)} className="p-2 bg-black/40 hover:bg-red-500 rounded-full text-white transition-colors"><Trash2 size={14} /></button>
                                    </div>

                                    <div className="relative mb-4">
                                        <img src={emp.avatar} alt={emp.name} className="w-24 h-24 rounded-full object-cover border-4 border-white/10" />
                                        <span className={`absolute bottom-1 right-1 w-4 h-4 rounded-full border-2 border-[#1e1e1e] ${emp.status === 'Active' ? 'bg-emerald-500' : 'bg-gray-500'}`}></span>
                                    </div>
                                    <h3 className="text-lg font-bold text-white mb-1">{emp.name}</h3>
                                    <p className="text-indigo-400 text-sm mb-4">{emp.designation}</p>

                                    <div className="flex items-center gap-2 mb-6">
                                        <Badge variant="default" className="text-xs">{emp.department}</Badge>
                                        <Badge variant={getStatusVariant(emp.status)} className="text-xs">{emp.status}</Badge>
                                    </div>

                                    <div className="flex items-center gap-3 w-full border-t border-white/10 pt-4 mt-auto">
                                        <Button variant="ghost" className="flex-1 text-xs py-2 h-auto"><Mail size={16} className="mr-2" /> Email</Button>
                                        <div className="w-[1px] h-8 bg-white/10"></div>
                                        <Button variant="ghost" className="flex-1 text-xs py-2 h-auto"><Phone size={16} className="mr-2" /> Call</Button>
                                    </div>
                                </Card>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            )}

            {/* Employee Modal */}
            <EmployeeFormModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={editingEmployee ? handleUpdate : handleCreate}
                initialData={editingEmployee}
            />
        </div>
    );
};

export default EmployeeList;
