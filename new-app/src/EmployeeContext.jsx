import { createContext, useContext, useState } from "react";

const EmployeeContext = createContext();

export const EmployeeProvider = ({ children }) => {
  const [employees, setEmployees] = useState([
    { id: 1, name: "John", salary: 50000 },
    { id: 2, name: "David", salary: 70000 },
    { id: 3, name: "Mary", salary: 60000 },
  ]);

  // Add Employee
  const addEmployee = (employee) => {
    setEmployees((prev) => [...prev, employee]);
  };

  // Delete Employee
  const deleteEmployee = (id) => {
    setEmployees((prev) =>
      prev.filter((employee) => employee.id !== id)
    );
  };

  // Update Salary
  const updateEmployee = (id, newSalary) => {
    setEmployees((prev) =>
      prev.map((employee) =>
        employee.id === id
          ? { ...employee, salary: newSalary }
          : employee
      )
    );
  };

  return (
    <EmployeeContext.Provider
      value={{
        employees,
        addEmployee,
        deleteEmployee,
        updateEmployee,
      }}
    >
      {children}
    </EmployeeContext.Provider>
  );
};

export const useEmployees = () => useContext(EmployeeContext);