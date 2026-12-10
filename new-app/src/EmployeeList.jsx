import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getStoredUser } from './EmployeeAuth';

export default function EmployeeList() {
    const [employees, setEmployees] = useState([]);
    const [search, setSearch] = useState('');
    const [department, setDepartment] = useState('All');
    const [sortBy, setSortBy] = useState('name');
    const [pendingDeleteEmail, setPendingDeleteEmail] = useState(null);
    const navigate = useNavigate();
    const currentUser = getStoredUser();
    const isAdmin = currentUser?.role === 'Admin';

    useEffect(() => {
        const storedEmployees = JSON.parse(localStorage.getItem('employees')) || [];
        setEmployees(storedEmployees);
    }, []);

    const stats = useMemo(() => {
        if (!employees.length) {
            return {
                totalEmployees: 0,
                highestSalary: 0,
                lowestSalary: 0,
                averageSalary: 0,
            };
        }

        const salaries = employees.map((emp) => Number(emp.salary) || 0);
        const totalSalary = salaries.reduce((sum, amount) => sum + amount, 0);

        return {
            totalEmployees: employees.length,
            highestSalary: Math.max(...salaries),
            lowestSalary: Math.min(...salaries),
            averageSalary: Number((totalSalary / salaries.length).toFixed(2)),
        };
    }, [employees]);

    const visibleEmployees = useMemo(() => {
        const searchTerm = search.toLowerCase();

        const filteredEmployees = employees.filter((emp) => {
            const matchesSearch = !searchTerm ||
                emp.name?.toLowerCase().includes(searchTerm) ||
                emp.email?.toLowerCase().includes(searchTerm) ||
                emp.department?.toLowerCase().includes(searchTerm);
            const matchesDepartment = department === 'All' || emp.department === department;

            return matchesSearch && matchesDepartment;
        });

        return filteredEmployees.sort((a, b) => {
            if (sortBy === 'salaryAsc') {
                return (Number(a.salary) || 0) - (Number(b.salary) || 0);
            }
            if (sortBy === 'salaryDesc') {
                return (Number(b.salary) || 0) - (Number(a.salary) || 0);
            }
            return (a.name || '').localeCompare(b.name || '');
        });
    }, [employees, search, department, sortBy]);

    const deleteEmployee = (email) => {
        const employeeData = employees.filter((emp) => emp.email !== email);
        localStorage.setItem('employees', JSON.stringify(employeeData));
        setEmployees(employeeData);
        setPendingDeleteEmail(null);
    };

    const toggleStatus = (email) => {
        const updatedEmployees = employees.map((emp) =>
            emp.email === email
                ? { ...emp, status: emp.status === 'Active' ? 'Inactive' : 'Active' }
                : emp
        );

        localStorage.setItem('employees', JSON.stringify(updatedEmployees));
        setEmployees(updatedEmployees);
    };

    if (!isAdmin) {
        return (
            <div>
                <h3>Access denied</h3>
                <p>You cannot view the employee list as an employee.</p>
                {currentUser?.email && (
                    <button onClick={() => navigate(`/edit/${currentUser.email}`)}>Edit my details</button>
                )}
            </div>
        );
    }

    return (
        <div>
            <h2>Admin Employee Dashboard</h2>

            <div style={{ marginBottom: '16px' }}>
                <strong>Total Employees:</strong> {stats.totalEmployees}
                <strong>Highest Salary:</strong> ₹{stats.highestSalary}
                <strong>Lowest Salary:</strong> ₹{stats.lowestSalary}
                <strong>Average Salary:</strong> ₹{stats.averageSalary}
            </div>

            <div style={{ display: 'flex', gap: '12px', marginBottom: '12px', flexWrap: 'wrap' }}>
                <input
                    type="text"
                    placeholder="Search employees..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select value={department} onChange={(e) => setDepartment(e.target.value)}>
                    <option value="All">All Departments</option>
                    <option value="IT">IT</option>
                    <option value="HR">HR</option>
                    <option value="Finance">Finance</option>
                </select>

                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                    <option value="name">Sort by Name</option>
                    <option value="salaryAsc">Sort by Salary (Low to High)</option>
                    <option value="salaryDesc">Sort by Salary (High to Low)</option>
                </select>

                <Link to="/add">
                    <button>Add Employee</button>
                </Link>
            </div>

            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Department</th>
                        <th>Salary</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {visibleEmployees.map((emp) => (
                        <tr key={emp.email}>
                            <td>{emp.name}</td>
                            <td>{emp.email}</td>
                            <td>{emp.department}</td>
                            <td>₹{emp.salary}</td>
                            <td>{emp.status || 'Active'}</td>
                            <td>
                                <button onClick={() => toggleStatus(emp.email)}>
                                    {emp.status === 'Active' ? 'Deactivate' : 'Activate'}
                                </button>
                                <button onClick={() => setPendingDeleteEmail(emp.email)} style={{ marginLeft: '8px' }}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {pendingDeleteEmail && (
                <div style={{ marginTop: '12px' }}>
                    <p>Are you sure you want to delete this employee?</p>
                    <button onClick={() => deleteEmployee(pendingDeleteEmail)}>Confirm Delete</button>
                    <button onClick={() => setPendingDeleteEmail(null)} style={{ marginLeft: '8px' }}>Cancel</button>
                </div>
            )}
        </div>
    );
}