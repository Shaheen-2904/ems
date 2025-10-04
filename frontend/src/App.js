
import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import EmployeeList from './components/EmployeeList';
import EmployeeForm from './components/EmployeeForm';
import EmployeeEdit from './components/EmployeeEdit';

function App() {
  return (
    <div style={{ padding: 20, fontFamily: 'Arial, sans-serif' }}>
      <h1>Employee Management System</h1>
      <nav style={{ marginBottom: 20 }}>
        {/* <Link to="/">Employees</Link> | <Link to="/add">Add Employee</Link> */}
      </nav>
      <Routes>
        <Route path="/" element={<EmployeeList />} />
        <Route path="/add" element={<EmployeeForm />} />
        <Route path="/edit/:id" element={<EmployeeEdit />} />
      </Routes>
    </div>
  );
}

export default App;
