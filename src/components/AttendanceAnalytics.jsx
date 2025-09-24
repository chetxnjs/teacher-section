import React, { useState } from "react";
import AttendanceChart from "./AttendanceChart";
import AttendanceStatsGraph from "./AttendanceStatsGraph";
import { useSettings } from "../contexts/SettingsContext";

const AttendanceAnalytics = () => {
  const [selectedFilter, setSelectedFilter] = useState("1D");
  const { settings } = useSettings();

  // Generate different data based on selected filter
  const getAttendanceData = (period) => {
    const baseData = {
      "1D": [
        { className: "BCA-1", present: 28, absent: 7, total: 35 },
        { className: "BCA-2", present: 32, absent: 3, total: 35 },
        { className: "BCA-3", present: 25, absent: 10, total: 35 },
      ],
      "1W": [
        { className: "BCA-1", present: 180, absent: 45, total: 225 },
        { className: "BCA-2", present: 210, absent: 15, total: 225 },
        { className: "BCA-3", present: 165, absent: 60, total: 225 },
      ],
      "1M": [
        { className: "BCA-1", present: 680, absent: 170, total: 850 },
        { className: "BCA-2", present: 720, absent: 130, total: 850 },
        { className: "BCA-3", present: 650, absent: 200, total: 850 },
      ],
      "6M": [
        { className: "BCA-1", present: 4200, absent: 1050, total: 5250 },
        { className: "BCA-2", present: 4500, absent: 750, total: 5250 },
        { className: "BCA-3", present: 3900, absent: 1350, total: 5250 },
      ],
      "1Y": [
        { className: "BCA-1", present: 8400, absent: 2100, total: 10500 },
        { className: "BCA-2", present: 9000, absent: 1500, total: 10500 },
        { className: "BCA-3", present: 7800, absent: 2700, total: 10500 },
      ],
    };

    return baseData[period].map((item) => {
      // Simple, clear colors that match the zinc gradient background
      // Present = Emerald (success/positive), Absent = Red (alert/negative)
      return {
        ...item,
        presentColor: settings.darkMode ? "bg-emerald-500" : "bg-emerald-600",
        absentColor: settings.darkMode ? "bg-red-500" : "bg-red-600",
      };
    });
  };

  const attendanceData = getAttendanceData(selectedFilter);

  return (
    <div className="space-y-6">
      {/* Main Attendance Chart and Statistics Graph - Side by Side */}
      <div className="grid grid-cols-1 lg:grid-cols-7 gap-3">
        {/* Left side - Main Attendance Chart with Filter Controls */}
        <div className="lg:col-span-4">
          <AttendanceChart
            selectedFilter={selectedFilter}
            setSelectedFilter={setSelectedFilter}
            attendanceData={attendanceData}
          />
        </div>

        {/* Right side - Connected Statistics Graph */}
        <div className="lg:col-span-3">
          <AttendanceStatsGraph
            selectedFilter={selectedFilter}
            attendanceData={attendanceData}
          />
        </div>
      </div>
    </div>
  );
};

export default AttendanceAnalytics;
