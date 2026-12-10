import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getStoredUser, saveStoredUser } from './EmployeeAuth';

const initialEmployee = {
    name: '',
    email: '',
    mobile: '',
    gender: 'Male',
    department: 'IT',
    skills: [],
    address: '',
    salary: '',
    status: 'Active'
};

export default function EmployeeForm() {
    const [employee, setEmployee] = useState(initialEmployee);
    const [currentUser, setCurrentUser] = useState(getStoredUser() || { name: '', email: '', role: 'Employee' });
    const navigate = useNavigate();
    const { email } = useParams();
    const isEditMode = Boolean(email);
    const isAdmin = currentUser?.role === 'Admin';

    useEffect(() => {
        const storedUser = getStoredUser();
        if (storedUser) {
            setCurrentUser(storedUser);
        }

        if (email) {
            const employees = JSON.parse(localStorage.getItem('employees')) || [];
            const emp = employees.find((item) => item.email === email);
            if (emp) {
                setEmployee({ ...emp, status: emp.status || 'Active' });
            }
        } else if (storedUser) {
            setEmployee((prev) => ({
                ...prev,
                name: storedUser.name || prev.name,
                email: storedUser.email || prev.email,
            }));
        }
    }, [email]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEmployee((prev) => ({ ...prev, [name]: value }));

        if (name === 'name' || name === 'email') {
            setCurrentUser((prev) => ({ ...prev, [name]: value }));
        }
    };

    const handleRoleChange = (e) => {
        const role = e.target.value;
        setCurrentUser((prev) => ({ ...prev, role }));
    };

    const handleSkill = (e) => {
        let skills = [...employee.skills];
        if (e.target.checked) {
            skills.push(e.target.value);
        } else {
            skills = skills.filter((skill) => skill !== e.target.value);
        }
        setEmployee((prev) => ({ ...prev, skills }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const activeUser = {
            ...currentUser,
            name: employee.name.trim(),
            email: employee.email.trim(),
            role: currentUser.role
        };

        if (!activeUser.name) {
            alert('Please enter employee name');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(activeUser.email)) {
            alert('Please enter a valid email address');
            return;
        }

        if (isAdmin && isEditMode) {
            alert('Admin cannot edit employee details');
            return;
        }

        if (activeUser.role === 'Employee' && !isEditMode) {
            alert('Employees can only edit their own details');
            return;
        }

        if (activeUser.role === 'Employee' && isEditMode && activeUser.email !== email) {
            alert('Employees can only edit their own details');
            return;
        }

        if (!employee.salary || Number(employee.salary) <= 0) {
            alert('Salary must be greater than 0');
            return;
        }

        saveStoredUser(activeUser);

        const employees = JSON.parse(localStorage.getItem('employees')) || [];
        const employeeToSave = {
            ...employee,
            status: employee.status || 'Active'
        };

        if (isEditMode) {
            const updatedEmployees = employees.map((emp) =>
                emp.email === email ? employeeToSave : emp
            );
            localStorage.setItem('employees', JSON.stringify(updatedEmployees));
        } else {
            const emailExists = employees.some((emp) => emp.email === employeeToSave.email);
            if (emailExists) {
                alert('Employee with this email already exists');
                return;
            }
            localStorage.setItem('employees', JSON.stringify([...employees, employeeToSave]));
        }

        navigate('/');
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="role">User role</label>
                <select id="role" value={currentUser.role} onChange={handleRoleChange}>
                    <option value="Admin">Admin</option>
                    <option value="Employee">Employee</option>
                </select>
            </div>
            {isAdmin && isEditMode && <p>Admin cannot edit employee details.</p>}
            {!isAdmin && !isEditMode && <p>Employees can only edit their own details.</p>}
            <input
                type="text"
                name="name"
                value={employee.name}
                onChange={handleChange}
                placeholder="Employee Name"
            />
            <input
                type="email"
                name="email"
                value={employee.email}
                onChange={handleChange}
                placeholder="Employee Email"
            />
            <input
                type="number"
                name="mobile"
                value={employee.mobile}
                onChange={handleChange}
                placeholder="Employee Mobile"
            />
            <label>
                <input
                    type="radio"
                    name="gender"
                    value="Male"
                    checked={employee.gender === 'Male'}
                    onChange={handleChange}
                />
                Male
            </label>
            <label>
                <input
                    type="radio"
                    name="gender"
                    value="Female"
                    checked={employee.gender === 'Female'}
                    onChange={handleChange}
                />
                Female
            </label>
            <select
                name="department"
                value={employee.department}
                onChange={handleChange}
            >
                <option value="IT">IT</option>
                <option value="HR">HR</option>
                <option value="Finance">Finance</option>
            </select>
            <label>
                <input
                    type="checkbox"
                    name="skills"
                    value="JavaScript"
                    checked={employee.skills.includes('JavaScript')}
                    onChange={handleSkill}
                />
                JavaScript
            </label>
            <label>
                <input
                    type="checkbox"
                    name="skills"
                    value="React"
                    checked={employee.skills.includes('React')}
                    onChange={handleSkill}
                />
                React
            </label>
            <label>
                <input
                    type="checkbox"
                    name="skills"
                    value="Node.js"
                    checked={employee.skills.includes('Node.js')}
                    onChange={handleSkill}
                />
                Node.js
            </label>
            <textarea
                name="address"
                value={employee.address}
                onChange={handleChange}
                placeholder="Employee Address"
            />
            <input
                type="number"
                name="salary"
                value={employee.salary}
                onChange={handleChange}
                placeholder="Employee Salary"
            />
            <button type="submit">
                {isEditMode ? 'Update' : 'Add'}
            </button>
        </form>
    );
}