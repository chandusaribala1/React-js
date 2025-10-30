import React from "react";
import "./SummaryPanel.css";

const SummaryPanel = ({ attendance }) => {
  // Calculate summary counts
  const totalDays = attendance.length;
  const presentCount = attendance.filter(a => a.status === "Present").length;
  const absentCount = attendance.filter(a => a.status === "Absent").length;
  const halfdayCount = attendance.filter(a => a.status === "Half-day").length;

  // Calculate percentages
  const presentPercent = ((presentCount / totalDays) * 100).toFixed(1);
  const absentPercent = ((absentCount / totalDays) * 100).toFixed(1);
  const halfdayPercent = ((halfdayCount / totalDays) * 100).toFixed(1);

  return (
    <div className="summary-panel">
      <h3>Attendance Summary</h3>
      <div className="summary-cards">
        <div className="summary-card present">
          <h4>Present</h4>
          <p>{presentCount}</p>
          <span>{presentPercent}%</span>
        </div>
        <div className="summary-card absent">
          <h4>Absent</h4>
          <p>{absentCount}</p>
          <span>{absentPercent}%</span>
        </div>
        <div className="summary-card halfday">
          <h4>Half-day</h4>
          <p>{halfdayCount}</p>
          <span>{halfdayPercent}%</span>
        </div>
      </div>
    </div>
  );
};

export default SummaryPanel;
