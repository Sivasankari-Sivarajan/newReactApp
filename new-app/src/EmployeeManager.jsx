import { useState } from "react";
import { useEmployees } from "./EmployeeContext";

function EmployeeManager() {
  const {
    employees,
    addEmployee,
    deleteEmployee,
    updateEmployee,
  } = useEmployees();

  const [name, setName] = useState("");
  const [salary, setSalary] = useState("");
  const [search, setSearch] = useState("");

  const filteredEmployees = employees.filter((employee) =>
    employee.name.toLowerCase().includes(search.toLowerCase())
  );

  const highestSalaryEmployee = employees.reduce(
    (highest, current) =>
      current.salary > highest.salary ? current : highest,
    employees[0]
  );

  const handleAddEmployee = () => {
    if (!name || !salary) return;

    addEmployee({
      id: Date.now(),
      name,
      salary: Number(salary),
    });

    setName("");
    setSalary("");
  };

  return (
    <div>
      <h2>Employee Management</h2>

      {/* Search */}
      <input
        type="text"
        placeholder="Search Employee"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <br />
      <br />

      {/* Add Employee */}
      <input
        type="text"
        placeholder="Employee Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Salary"
        value={salary}
        onChange={(e) => setSalary(e.target.value)}
      />

      <button onClick={handleAddEmployee}>
        Add Employee
      </button>

      <hr />

      {/* Employee List */}
      {filteredEmployees.map((employee) => (
        <div key={employee.id}>
          <p>
            {employee.name} - ₹{employee.salary}
          </p>

          <button
            onClick={() =>
              updateEmployee(
                employee.id,
                employee.salary + 5000
              )
            }
          >
            Increase Salary
          </button>

          <button
            onClick={() => deleteEmployee(employee.id)}
          >
            Delete
          </button>
        </div>
      ))}

      <hr />

      <h3>Total Employees: {employees.length}</h3>

      {highestSalaryEmployee && (
        <h3>
          Highest Salary Employee:
          {highestSalaryEmployee.name} (₹
          {highestSalaryEmployee.salary})
        </h3>
      )}
    </div>
  );
}

export default EmployeeManager;