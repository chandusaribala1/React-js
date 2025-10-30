import React, { useState, useEffect } from "react";
import axios from "axios";

const EmployeeList = ({ onSelect }) => {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/employees")
      .then(res => setEmployees(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="employee-list">
      <h3>Select Employee</h3>
      {employees.map((emp) => (
        <button key={emp.id} onClick={() => onSelect(emp.id)}>
          {emp.name}
        </button>
      ))}
    </div>
  );
};

export default EmployeeList;
