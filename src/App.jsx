
import { useMemo, useState } from 'react';
import './App.css';

const employees = [
  { id: 1, name: 'Alice Johnson', department: 'Engineering', salary: 95000 },
  { id: 2, name: 'Bob Smith', department: 'Marketing', salary: 80000 },
  { id: 3, name: 'Carol White', department: 'Engineering', salary: 110000 },
  { id: 4, name: 'David Brown', department: 'Human Resources', salary: 72000 },
  { id: 5, name: 'Emma Davis', department: 'Finance', salary: 98000 },
  { id: 6, name: 'Frank Lopez', department: 'Engineering', salary: 102000 },
  { id: 7, name: 'Grace Lee', department: 'Marketing', salary: 87000 },
  { id: 8, name: 'Henry Wilson', department: 'Finance', salary: 105000 },
];

const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

const departments = ['All', ...new Set(employees.map((employee) => employee.department))];

const App = () => {
  const [selectedDepartment, setSelectedDepartment] = useState('Engineering');

  const filteredEmployees = useMemo(() => {
    if (selectedDepartment === 'All') {
      return employees;
    }

    return employees.filter(
      (employee) => employee.department === selectedDepartment,
    );
  }, [selectedDepartment]);

  const averageSalary = useMemo(() => {
    if (filteredEmployees.length === 0) {
      return 0;
    }

    const totalSalary = filteredEmployees.reduce(
      (sum, employee) => sum + employee.salary,
      0,
    );

    return Math.round(totalSalary / filteredEmployees.length);
  }, [filteredEmployees]);

  return (
    <main className="page-shell">
      <section className="employees-card" aria-labelledby="employees-heading">
        <header className="hero">
          <h1 id="employees-heading">Employees</h1>
        </header>

        <div className="content-card">
          <div className="filter-row">
            <label htmlFor="department-filter">Filter by Department:</label>
            <select
              id="department-filter"
              value={selectedDepartment}
              onChange={(event) => setSelectedDepartment(event.target.value)}
            >
              {departments.map((department) => (
                <option key={department} value={department}>
                  {department}
                </option>
              ))}
            </select>
          </div>

          <p className="average-salary">
            Average Salary:{' '}
            <strong>{currencyFormatter.format(averageSalary)}</strong>
          </p>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Salary</th>
                </tr>
              </thead>
              <tbody>
                {filteredEmployees.map((employee) => (
                  <tr key={employee.id}>
                    <td>{employee.name}</td>
                    <td>{employee.department}</td>
                    <td>{currencyFormatter.format(employee.salary)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
};

export default App;
