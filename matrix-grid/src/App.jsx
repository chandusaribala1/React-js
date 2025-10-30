import React, { useState } from "react";
import EmployeeList from "./Component/Employeelist.jsx";
import AttendanceGrid from "./Component/Attendencegrid.jsx";
import "./App.css";

function App() {
  const [selectedId, setSelectedId] = useState(null);

  return (
    <div className="App">
      <h1>Employee Attendance & Payroll Dashboard</h1>
      <div className="container">
        <EmployeeList onSelect={setSelectedId} />
        {selectedId && <AttendanceGrid employeeId={selectedId} />}
      </div>
    </div>
  );
}

export default App;
