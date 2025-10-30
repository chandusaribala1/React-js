import React, { useState, useEffect } from "react";
import axios from "axios";
import "./AttendenceGrid.css";
import SummaryPanel from "./SummaryPanel.jsx";
const AttendanceGrid = ({ employeeId }) => {
  const [attendance, setAttendance] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:5000/attendance?employeeId=${employeeId}`)
      .then(res => setAttendance(res.data))
      .catch(err => console.log(err));
  }, [employeeId]);

  const toggleStatus = (dayIndex) => {
    const updated = [...attendance];
    updated[dayIndex].status =
      updated[dayIndex].status === "Present"
        ? "Absent"
        : updated[dayIndex].status === "Absent"
        ? "Half-day"
        : "Present";
    setAttendance(updated);

    axios.put(`http://localhost:5000/attendance/${updated[dayIndex].id}`, updated[dayIndex]);
  };

  return (
    <div className="grid-container">
      <h3>Attendance for Employee ID: {employeeId}</h3>
      <div className="grid">
        {attendance.map((day, index) => (
          <div
            key={day.id}
            className={`cell ${day.status.toLowerCase()}`}
            onClick={() => toggleStatus(index)}
          >
            {index + 1}
          </div>
        ))}
      </div>
      <SummaryPanel attendance={attendance} />
    </div>
  );
};

export default AttendanceGrid;
