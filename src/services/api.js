import dummyData from '../data/dummy.json';

// Simulate network delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  // Auth
  login: async (email, password, role) => {
    await delay(800);
    // Simple mock validation (accept generic passwords for demo)
    const user = dummyData.users.find(u => u.email === email && u.role === role);
    if (user) {
      return { success: true, user, token: 'mock-jwt-token' };
    }
    return { success: false, message: 'Invalid credentials or role mismatch' };
  },

  // Employees
  getEmployees: async () => {
    await delay(500);
    return dummyData.employees;
  },

  getEmployeeById: async (id) => {
    await delay(300);
    return dummyData.employees.find(e => e.id === id);
  },

  createEmployee: async (employeeData) => {
    await delay(800);
    const newEmployee = {
      ...employeeData,
      id: `EMP${String(dummyData.employees.length + 100).padStart(3, '0')}`,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(employeeData.name)}&background=random`
    };
    // In a real app we'd push to the array, but here we just return the object
    // State management will handle the UI update
    return newEmployee;
  },

  updateEmployee: async (id, updates) => {
    await delay(600);
    return { id, ...updates };
  },

  deleteEmployee: async (id) => {
    await delay(600);
    return { success: true, id };
  },

  // Stats
  getStats: async () => {
    await delay(400);
    return dummyData.stats;
  }
};
