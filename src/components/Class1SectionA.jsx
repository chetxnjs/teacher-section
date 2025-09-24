import React, { useState, useEffect, useRef } from "react";
import {
  Calendar,
  Users,
  TrendingUp,
  TrendingDown,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  X,
  CheckCircle,
  XCircle,
  BarChart3,
  Target,
  ChevronDown,
} from "lucide-react";
import { useSettings } from "../contexts/SettingsContext";
import Header from "./Header";
import Sidebar from "./Sidebar";

// Utility function to export data to Excel
const exportToExcel = (data, filename = "attendance_report.csv") => {
  // Create worksheet data
  const wsData = [
    [
      "Roll No",
      "Name",
      "Subject",
      "Lectures Attended",
      "Attendance Percentage",
    ], // Header row
    ...data.map((student) => [
      student.rollNo,
      student.name,
      "Programming in C", // Subject name
      `${student.attended}/${student.totalClasses}`,
      `${student.attendancePercent.toFixed(1)}%`,
    ]),
  ];

  // Create CSV content (simple Excel-compatible format)
  const csvContent = wsData
    .map((row) =>
      row
        .map((cell) =>
          typeof cell === "string" && cell.includes(",") ? `"${cell}"` : cell
        )
        .join(",")
    )
    .join("\n");

  // Create and download file
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");

  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", filename);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};

// Utility function to export data to PDF
const exportToPDF = (data, filename = "attendance_report.pdf") => {
  // Create HTML content for PDF
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Programming in C - Attendance Report</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .header { text-align: center; margin-bottom: 30px; }
        .title { font-size: 24px; font-weight: bold; color: #333; }
        .subtitle { font-size: 16px; color: #666; margin-top: 5px; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
        th { background-color: #f5f5f5; font-weight: bold; }
        tr:nth-child(even) { background-color: #f9f9f9; }
        .attendance-excellent { color: #059669; font-weight: bold; }
        .attendance-good { color: #2563eb; font-weight: bold; }
        .attendance-warning { color: #d97706; font-weight: bold; }
        .attendance-critical { color: #dc2626; font-weight: bold; }
        .summary { margin-top: 20px; padding: 15px; background-color: #f0f9ff; border-radius: 8px; }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="title">Programming in C - Attendance Report</div>
        <div class="subtitle">BCA 1st Year Section A • Generated on ${new Date().toLocaleDateString()}</div>
      </div>
      
      <div class="summary">
        <h3>Summary Statistics</h3>
        <p><strong>Total Students:</strong> ${data.length}</p>
        <p><strong>Average Attendance:</strong> ${(
          data.reduce((sum, student) => sum + student.attendancePercent, 0) /
          data.length
        ).toFixed(1)}%</p>
        <p><strong>Students with >85% Attendance:</strong> ${
          data.filter((s) => s.attendancePercent >= 85).length
        }</p>
        <p><strong>Students with <70% Attendance:</strong> ${
          data.filter((s) => s.attendancePercent < 70).length
        }</p>
      </div>
      
      <table>
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Subject</th>
            <th>Lectures Attended</th>
            <th>Attendance Percentage</th>
          </tr>
        </thead>
        <tbody>
          ${data
            .map((student) => {
              const attendanceClass =
                student.attendancePercent >= 85
                  ? "attendance-excellent"
                  : student.attendancePercent >= 75
                  ? "attendance-good"
                  : student.attendancePercent >= 65
                  ? "attendance-warning"
                  : "attendance-critical";

              return `
              <tr>
                <td>${student.rollNo}</td>
                <td>${student.name}</td>
                <td>Programming in C</td>
                <td>${student.attended}/${student.totalClasses}</td>
                <td class="${attendanceClass}">${student.attendancePercent.toFixed(
                1
              )}%</td>
              </tr>
            `;
            })
            .join("")}
        </tbody>
      </table>
    </body>
    </html>
  `;

  // Create a new window and print
  const printWindow = window.open("", "_blank");
  printWindow.document.write(htmlContent);
  printWindow.document.close();

  // Wait for content to load then trigger print dialog
  printWindow.onload = () => {
    printWindow.print();
    printWindow.close();
  };
};

const Class1SectionA = ({ onBack, onPageChange }) => {
  const { settings } = useSettings();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dateRange, setDateRange] = useState("This Week");
  const [sortOrder, setSortOrder] = useState("none"); // 'none', 'asc', 'desc'
  const [hoveredPoint, setHoveredPoint] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [exportDropdownOpen, setExportDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setExportDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Student data with attendance details
  const studentData = [
    {
      rollNo: "BCA001",
      name: "Rahul Sharma",
      attended: 23,
      totalClasses: 25,
      attendancePercent: 92.0,
      status: "Excellent",
    },
    {
      rollNo: "BCA002",
      name: "Priya Patel",
      attended: 18,
      totalClasses: 25,
      attendancePercent: 72.0,
      status: "Good",
    },
    {
      rollNo: "BCA003",
      name: "Amit Kumar",
      attended: 22,
      totalClasses: 25,
      attendancePercent: 88.0,
      status: "Excellent",
    },
    {
      rollNo: "BCA004",
      name: "Sneha Singh",
      attended: 15,
      totalClasses: 25,
      attendancePercent: 60.0,
      status: "Warning",
    },
    {
      rollNo: "BCA005",
      name: "Vikash Gupta",
      attended: 24,
      totalClasses: 25,
      attendancePercent: 96.0,
      status: "Excellent",
    },
    {
      rollNo: "BCA006",
      name: "Ritu Sharma",
      attended: 19,
      totalClasses: 25,
      attendancePercent: 76.0,
      status: "Good",
    },
    {
      rollNo: "BCA007",
      name: "Deepak Singh",
      attended: 14,
      totalClasses: 25,
      attendancePercent: 56.0,
      status: "Critical",
    },
    {
      rollNo: "BCA008",
      name: "Kavya Reddy",
      attended: 21,
      totalClasses: 25,
      attendancePercent: 84.0,
      status: "Good",
    },
    {
      rollNo: "BCA009",
      name: "Arjun Patel",
      attended: 25,
      totalClasses: 25,
      attendancePercent: 100.0,
      status: "Excellent",
    },
    {
      rollNo: "BCA010",
      name: "Meera Joshi",
      attended: 17,
      totalClasses: 25,
      attendancePercent: 68.0,
      status: "Warning",
    },
  ];

  // Generate attendance history based on student's actual attendance data
  const getStudentAttendanceHistory = (student) => {
    const history = [];
    const totalClasses = student.totalClasses;
    const attended = student.attended;
    const absent = totalClasses - attended;

    // Generate dates for the last totalClasses days (excluding weekends for realism)
    const dates = [];
    let currentDate = new Date("2024-10-20");
    let classCount = 0;

    while (classCount < totalClasses) {
      const dayOfWeek = currentDate.getDay();
      // Skip weekends (0 = Sunday, 6 = Saturday)
      if (dayOfWeek !== 0 && dayOfWeek !== 6) {
        dates.unshift(new Date(currentDate));
        classCount++;
      }
      currentDate.setDate(currentDate.getDate() - 1);
    }

    // Create attendance pattern: distribute absences randomly but ensure correct totals
    const attendancePattern = Array(totalClasses).fill("Present");

    // Randomly place absences
    const absentIndices = new Set();
    while (absentIndices.size < absent) {
      const randomIndex = Math.floor(Math.random() * totalClasses);
      absentIndices.add(randomIndex);
    }

    // Mark absences
    absentIndices.forEach((index) => {
      attendancePattern[index] = "Absent";
    });

    // Create history records
    dates.forEach((date, index) => {
      history.push({
        date: date.toISOString().split("T")[0],
        status: attendancePattern[index],
        subject: "Programming C",
      });
    });

    return history.reverse(); // Show most recent first
  };

  // Handle student row click
  const handleStudentClick = (student) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
  };

  // Close modal
  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedStudent(null);
  };

  // Sample attendance data for last 30 days
  const attendanceTrendData = [
    { day: 1, percentage: 88, date: "Oct 1" },
    { day: 2, percentage: 92, date: "Oct 2" },
    { day: 3, percentage: 85, date: "Oct 3" },
    { day: 4, percentage: 90, date: "Oct 4" },
    { day: 5, percentage: 87, date: "Oct 5" },
    { day: 6, percentage: 83, date: "Oct 6" },
    { day: 7, percentage: 89, date: "Oct 7" },
    { day: 8, percentage: 94, date: "Oct 8" },
    { day: 9, percentage: 86, date: "Oct 9" },
    { day: 10, percentage: 88, date: "Oct 10" },
    { day: 11, percentage: 91, date: "Oct 11" },
    { day: 12, percentage: 89, date: "Oct 12" },
    { day: 13, percentage: 85, date: "Oct 13" },
    { day: 14, percentage: 93, date: "Oct 14" },
    { day: 15, percentage: 87, date: "Oct 15" },
    { day: 16, percentage: 90, date: "Oct 16" },
    { day: 17, percentage: 84, date: "Oct 17" },
  ];

  // Get sorted student data based on attendance percentage
  const getSortedStudents = () => {
    if (sortOrder === "asc") {
      return [...studentData].sort(
        (a, b) => a.attendancePercent - b.attendancePercent
      );
    } else if (sortOrder === "desc") {
      return [...studentData].sort(
        (a, b) => b.attendancePercent - a.attendancePercent
      );
    }
    return studentData; // Default order
  };

  // Toggle sort order
  const toggleSort = () => {
    if (sortOrder === "none") {
      setSortOrder("asc");
    } else if (sortOrder === "asc") {
      setSortOrder("desc");
    } else {
      setSortOrder("none");
    }
  };

  // Get status color based on attendance percentage
  const getStatusColor = (status) => {
    switch (status) {
      case "Excellent":
        return "bg-green-100 text-green-800 border-green-200";
      case "Good":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "Warning":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Critical":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusColorDark = (status) => {
    switch (status) {
      case "Excellent":
        return "bg-green-900/50 text-green-300 border-green-700";
      case "Good":
        return "bg-blue-900/50 text-blue-300 border-blue-700";
      case "Warning":
        return "bg-yellow-900/50 text-yellow-300 border-yellow-700";
      case "Critical":
        return "bg-red-900/50 text-red-300 border-red-700";
      default:
        return "bg-gray-700 text-gray-300 border-gray-600";
    }
  };

  const dateRangeOptions = [
    "Today",
    "This Week",
    "This Month",
    "Last 7 Days",
    "Last 30 Days",
    "Custom Range",
  ];

  const handlePageChange = (page) => {
    if (page === "dashboard") {
      onBack();
    } else if (onPageChange) {
      // Pass through other page navigation to parent
      onPageChange(page);
    }
    setSidebarOpen(false); // Close sidebar when navigating
  };

  const handleNameClick = () => {
    // Handle name click if needed (e.g., go to settings)
    onBack();
  };

  // Handle export report functionality
  const handleExportReport = (format) => {
    const currentDate = new Date()
      .toLocaleDateString("en-US", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      })
      .replace(/\//g, "-");

    if (format === "excel") {
      const filename = `Programming_in_C_Attendance_Report_${currentDate}.csv`;
      exportToExcel(studentData, filename);
    } else if (format === "pdf") {
      const filename = `Programming_in_C_Attendance_Report_${currentDate}.pdf`;
      exportToPDF(studentData, filename);
    }

    setExportDropdownOpen(false);
  };

  return (
    <div
      className={`min-h-screen transition-all duration-300 ${
        settings.darkMode ? "zinc-gradient-dark" : "zinc-gradient"
      }`}
    >
      <Header onNameClick={handleNameClick} />

      <div className="flex">
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
          onPageChange={handlePageChange}
        />

        <div
          className={`flex-1 transition-all duration-300 ${
            settings.darkMode ? "zinc-gradient-dark" : "zinc-gradient"
          } ${sidebarOpen ? "ml-56" : "ml-14"}`}
        >
          <main className="p-3">
            {/* Header with subject name */}
            <div className="flex items-center justify-center mb-4">
              {/* Subject name centered */}
              <div className="flex-1">
                <h1
                  className={`text-4xl font-bold text-center transition-colors duration-300 ${
                    settings.darkMode ? "text-white" : "text-gray-800"
                  }`}
                >
                  Programming in C
                </h1>
              </div>
            </div>

            {/* Metrics Cards - Left to Right */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {/* 1. Total Students - Foundation */}
              <div
                className={`p-4 rounded-lg border transition-all duration-300 shadow-lg hover:shadow-xl ${
                  settings.darkMode
                    ? "bg-gray-800/70 border-gray-700/50 backdrop-blur-md"
                    : "bg-white/70 border-gray-200/50 backdrop-blur-md"
                }`}
              >
                <div className="flex items-center mb-2">
                  <Users className="h-6 w-6 text-blue-600 mr-3" />
                  <h3
                    className={`text-sm font-bold transition-colors duration-300 ${
                      settings.darkMode ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    Total Students
                  </h3>
                </div>
                <p
                  className={`text-3xl font-bold transition-colors duration-300 ${
                    settings.darkMode ? "text-white" : "text-gray-800"
                  }`}
                >
                  45
                </p>
              </div>

              {/* 2. Average Attendance % - Overall Performance */}
              <div
                className={`p-4 rounded-lg border transition-all duration-300 shadow-lg hover:shadow-xl ${
                  settings.darkMode
                    ? "bg-gray-800/70 border-gray-700/50 backdrop-blur-md"
                    : "bg-white/70 border-gray-200/50 backdrop-blur-md"
                }`}
              >
                <div className="flex items-center mb-2">
                  <BarChart3 className="h-6 w-6 text-purple-600 mr-3" />
                  <h3
                    className={`text-sm font-bold transition-colors duration-300 ${
                      settings.darkMode ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    Average Attendance
                  </h3>
                </div>
                <p
                  className={`text-3xl font-bold transition-colors duration-300 ${
                    settings.darkMode ? "text-purple-400" : "text-purple-600"
                  }`}
                >
                  87.2%
                </p>
              </div>

              {/* 3. Today's Attendance % - Today's Snapshot */}
              <div
                className={`p-4 rounded-lg border transition-all duration-300 relative overflow-hidden ${
                  settings.darkMode
                    ? "bg-gray-800/70 border-gray-700/50 backdrop-blur-md shadow-lg hover:shadow-xl"
                    : "bg-white/70 border-gray-200/50 backdrop-blur-md"
                } ${
                  settings.darkMode
                    ? "shadow-[0_8px_20px_rgba(34,197,94,0.3),0_4px_10px_rgba(34,197,94,0.2)] hover:shadow-[0_12px_25px_rgba(34,197,94,0.4),0_6px_15px_rgba(34,197,94,0.3)]"
                    : "shadow-[0_8px_20px_rgba(34,197,94,0.25),0_4px_10px_rgba(34,197,94,0.15)] hover:shadow-[0_12px_25px_rgba(34,197,94,0.35),0_6px_15px_rgba(34,197,94,0.25)]"
                }`}
              >
                {/* Subtle background highlight */}
                <div
                  className={`absolute inset-0 opacity-10 ${
                    settings.darkMode ? "bg-green-400" : "bg-green-500"
                  }`}
                ></div>

                <div className="flex items-center mb-2 relative z-10">
                  <Calendar className="h-6 w-6 text-green-600 mr-3" />
                  <h3
                    className={`text-sm font-bold transition-colors duration-300 ${
                      settings.darkMode ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    Today's Attendance
                  </h3>
                </div>
                <p
                  className={`text-4xl font-bold transition-colors duration-300 relative z-10 ${
                    settings.darkMode ? "text-green-400" : "text-green-600"
                  }`}
                >
                  84.4%
                </p>
              </div>

              {/* 4. Trend % This Week - Weekly Trend */}
              <div
                className={`p-4 rounded-lg border transition-all duration-300 shadow-lg hover:shadow-xl ${
                  settings.darkMode
                    ? "bg-gray-800/70 border-gray-700/50 backdrop-blur-md"
                    : "bg-white/70 border-gray-200/50 backdrop-blur-md"
                }`}
              >
                <div className="flex items-center mb-2">
                  <Target className="h-6 w-6 text-orange-600 mr-3" />
                  <h3
                    className={`text-sm font-bold transition-colors duration-300 ${
                      settings.darkMode ? "text-gray-300" : "text-gray-600"
                    }`}
                  >
                    Trend This Week
                  </h3>
                </div>
                <div className="flex items-center justify-between">
                  <p
                    className={`text-2xl font-bold transition-colors duration-300 ${
                      settings.darkMode ? "text-green-400" : "text-green-600"
                    }`}
                  >
                    +2.1%
                  </p>
                  <div
                    className={`flex items-center px-2 py-1 rounded-full text-xs font-bold ${
                      settings.darkMode
                        ? "bg-green-900/30 text-green-400 border border-green-700/50"
                        : "bg-green-100 text-green-700 border border-green-200"
                    }`}
                  >
                    <TrendingUp className="h-3 w-3 mr-1" />
                    <span>UP</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Overview Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left: Line Chart - Attendance Trend (Last 30 Days) - Takes 2/3 width */}
              <div
                className={`lg:col-span-2 p-6 rounded-lg border transition-all duration-300 shadow-lg hover:shadow-xl ${
                  settings.darkMode
                    ? "bg-gray-800/70 border-gray-700/50 backdrop-blur-md"
                    : "bg-white/70 border-gray-200/50 backdrop-blur-md"
                }`}
              >
                <h3
                  className={`text-lg font-bold mb-4 transition-colors duration-300 ${
                    settings.darkMode ? "text-white" : "text-gray-800"
                  }`}
                >
                  Attendance Trend (Last 30 Days)
                </h3>

                {/* Line Chart Container */}
                <div className="relative h-64">
                  <svg
                    width="100%"
                    height="100%"
                    viewBox="0 0 800 250"
                    className="overflow-visible"
                  >
                    {/* Gradient definitions */}
                    <defs>
                      <pattern
                        id="grid-lines"
                        width="80"
                        height="50"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 80 0 L 0 0 0 50"
                          fill="none"
                          stroke={settings.darkMode ? "#374151" : "#e5e7eb"}
                          strokeWidth="1"
                        />
                      </pattern>

                      {/* Gradient for the line */}
                      <linearGradient
                        id="lineGradient"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="0%"
                      >
                        <stop
                          offset="0%"
                          stopColor="#3b82f6"
                          stopOpacity="0.8"
                        />
                        <stop
                          offset="50%"
                          stopColor="#1d4ed8"
                          stopOpacity="1"
                        />
                        <stop
                          offset="100%"
                          stopColor="#1e40af"
                          stopOpacity="0.9"
                        />
                      </linearGradient>

                      {/* Area fill gradient */}
                      <linearGradient
                        id="areaGradient"
                        x1="0%"
                        y1="0%"
                        x2="0%"
                        y2="100%"
                      >
                        <stop
                          offset="0%"
                          stopColor="#3b82f6"
                          stopOpacity="0.3"
                        />
                        <stop
                          offset="100%"
                          stopColor="#3b82f6"
                          stopOpacity="0.05"
                        />
                      </linearGradient>

                      {/* Drop shadow filter */}
                      <filter
                        id="dropshadow"
                        x="-20%"
                        y="-20%"
                        width="140%"
                        height="140%"
                      >
                        <feDropShadow
                          dx="0"
                          dy="2"
                          stdDeviation="3"
                          floodColor="#3b82f6"
                          floodOpacity="0.3"
                        />
                      </filter>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid-lines)" />

                    {/* Area fill under the lines */}
                    <path
                      d={(() => {
                        let path = "";
                        attendanceTrendData.forEach((point, index) => {
                          const x = 70 + index * 40;
                          const y = 40 + ((100 - point.percentage) / 25) * 150;

                          if (index === 0) {
                            path += `M ${x} ${y}`;
                          } else {
                            // Use straight lines instead of curves
                            path += ` L ${x} ${y}`;
                          }
                        });
                        // Close the area by drawing to bottom and back to start
                        const lastX =
                          70 + (attendanceTrendData.length - 1) * 40;
                        path += ` L ${lastX} 220 L 70 220 Z`;
                        return path;
                      })()}
                      fill="url(#areaGradient)"
                      style={{
                        opacity: "0",
                        animation: "fadeInArea 1s ease-out 1s forwards",
                      }}
                    />

                    {/* Y-axis labels */}
                    {[100, 95, 90, 85, 80, 75].map((value, index) => (
                      <g key={value}>
                        <text
                          x="30"
                          y={40 + index * 30}
                          fill={settings.darkMode ? "#9ca3af" : "#6b7280"}
                          fontSize="12"
                          textAnchor="middle"
                        >
                          {value}%
                        </text>
                        <line
                          x1="50"
                          y1={40 + index * 30}
                          x2="750"
                          y2={40 + index * 30}
                          stroke={settings.darkMode ? "#374151" : "#e5e7eb"}
                          strokeWidth="1"
                          strokeDasharray="2,2"
                        />
                      </g>
                    ))}

                    {/* Dynamic straight trend line based on data */}
                    <path
                      d={(() => {
                        let path = "";
                        attendanceTrendData.forEach((point, index) => {
                          const x = 70 + index * 40;
                          // Map percentage to Y-axis: 100% -> y=40, 75% -> y=190 (6 intervals * 30px each)
                          const y = 40 + ((100 - point.percentage) / 25) * 150;

                          if (index === 0) {
                            path += `M ${x} ${y}`;
                          } else {
                            // Use straight lines instead of curves
                            path += ` L ${x} ${y}`;
                          }
                        });
                        return path;
                      })()}
                      fill="none"
                      stroke="url(#lineGradient)"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      filter="url(#dropshadow)"
                      style={{
                        strokeDasharray: "1000",
                        strokeDashoffset: "1000",
                        animation: "drawLine 2s ease-out forwards",
                      }}
                    />

                    {/* Interactive data points */}
                    {attendanceTrendData.map((point, index) => {
                      const x = 70 + index * 40;
                      const y = 40 + ((100 - point.percentage) / 25) * 150;
                      const isHovered = hoveredPoint === index;

                      return (
                        <g key={index}>
                          {/* Hover area (invisible larger circle for easier hovering) */}
                          <circle
                            cx={x}
                            cy={y}
                            r="12"
                            fill="transparent"
                            style={{ cursor: "pointer" }}
                            onMouseEnter={() => setHoveredPoint(index)}
                            onMouseLeave={() => setHoveredPoint(null)}
                          />

                          {/* Visible data point */}
                          <circle
                            cx={x}
                            cy={y}
                            r={isHovered ? "7" : "5"}
                            fill="#ffffff"
                            stroke="#3b82f6"
                            strokeWidth="3"
                            style={{
                              transition: "all 0.3s ease",
                              filter: isHovered
                                ? "drop-shadow(0 6px 12px rgba(59, 130, 246, 0.5))"
                                : "drop-shadow(0 2px 4px rgba(59, 130, 246, 0.3))",
                              cursor: "pointer",
                            }}
                          />

                          {/* Hover tooltip */}
                          {isHovered && (
                            <g>
                              {/* Tooltip background */}
                              <rect
                                x={x - 35}
                                y={y - 45}
                                width="70"
                                height="30"
                                rx="6"
                                fill={settings.darkMode ? "#1f2937" : "#ffffff"}
                                stroke={
                                  settings.darkMode ? "#374151" : "#e5e7eb"
                                }
                                strokeWidth="1"
                                style={{
                                  filter:
                                    "drop-shadow(0 4px 12px rgba(0, 0, 0, 0.15))",
                                }}
                              />

                              {/* Tooltip text - percentage */}
                              <text
                                x={x}
                                y={y - 32}
                                textAnchor="middle"
                                fill={settings.darkMode ? "#ffffff" : "#1f2937"}
                                fontSize="12"
                                fontWeight="bold"
                              >
                                {point.percentage}%
                              </text>

                              {/* Tooltip text - date */}
                              <text
                                x={x}
                                y={y - 20}
                                textAnchor="middle"
                                fill={settings.darkMode ? "#9ca3af" : "#6b7280"}
                                fontSize="10"
                              >
                                {point.date}
                              </text>
                            </g>
                          )}
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* Chart Summary */}
                <div className="mt-4 flex justify-between text-sm">
                  <span
                    className={`transition-colors duration-300 ${
                      settings.darkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    Average: 87.2%
                  </span>
                  <span
                    className={`transition-colors duration-300 ${
                      settings.darkMode ? "text-green-400" : "text-green-600"
                    }`}
                  >
                    Trend: +2.1% ↗
                  </span>
                </div>

                {/* Descriptive Summary */}
                <div className="mt-3 pt-3 border-t">
                  <p
                    className={`text-sm transition-colors duration-300 ${
                      settings.darkMode ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    Attendance has{" "}
                    <span
                      className={`font-semibold ${
                        settings.darkMode ? "text-green-400" : "text-green-600"
                      }`}
                    >
                      increased by 2.1%
                    </span>{" "}
                    compared to last week.
                  </p>
                </div>
              </div>

              {/* Right: Pie/Donut Chart - Present vs Absent (Today) - Takes 1/3 width */}
              <div
                className={`p-4 rounded-lg border transition-all duration-300 shadow-lg hover:shadow-xl h-[450px] overflow-y-auto scrollable-hidden ${
                  settings.darkMode
                    ? "bg-gray-800/70 border-gray-700/50 backdrop-blur-md"
                    : "bg-white/70 border-gray-200/50 backdrop-blur-md"
                }`}
              >
                <h3
                  className={`text-lg font-bold mb-3 transition-colors duration-300 ${
                    settings.darkMode ? "text-white" : "text-gray-800"
                  }`}
                >
                  Class Overview
                </h3>

                {/* Donut Chart */}
                <div className="flex flex-col items-center">
                  <div className="relative w-28 h-28 mb-3">
                    <svg width="112" height="112" viewBox="0 0 112 112">
                      {/* Full circle filled with green (all students) */}
                      <circle
                        cx="56"
                        cy="56"
                        r="48"
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="10"
                      />

                      {/* Absent students - Red sections (15.6% of circle) */}
                      <circle
                        cx="56"
                        cy="56"
                        r="48"
                        fill="none"
                        stroke="#ef4444"
                        strokeWidth="10"
                        strokeDasharray={`${15.6 * 3.01} 301.59`}
                        strokeDashoffset="0"
                        transform="rotate(-90 56 56)"
                        style={{
                          strokeDashoffset: "301.59",
                          animation:
                            "fillCircleAbsent 1.5s ease-out 1s forwards",
                        }}
                      />

                      {/* Center text */}
                      <text
                        x="56"
                        y="52"
                        textAnchor="middle"
                        className={`text-lg font-bold fill-current ${
                          settings.darkMode ? "text-white" : "text-gray-800"
                        }`}
                      >
                        84.4%
                      </text>
                      <text
                        x="56"
                        y="66"
                        textAnchor="middle"
                        className={`text-xs fill-current ${
                          settings.darkMode ? "text-gray-400" : "text-gray-600"
                        }`}
                      >
                        Present
                      </text>
                    </svg>
                  </div>

                  {/* Legend */}
                  <div className="space-y-2 text-base">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
                      <span
                        className={`text-sm font-bold transition-colors duration-300 ${
                          settings.darkMode ? "text-gray-300" : "text-gray-700"
                        }`}
                      >
                        Present: 38 students
                      </span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-red-500 rounded-full mr-3"></div>
                      <span
                        className={`text-sm font-bold transition-colors duration-300 ${
                          settings.darkMode ? "text-gray-300" : "text-gray-700"
                        }`}
                      >
                        Absent: 7 students
                      </span>
                    </div>
                  </div>

                  {/* Additional Context */}
                  <div className="mt-4 pt-3 border-t">
                    <p
                      className={`text-base font-bold transition-colors duration-300 ${
                        settings.darkMode ? "text-gray-400" : "text-gray-600"
                      }`}
                    >
                      <span
                        className={`${
                          settings.darkMode ? "text-red-400" : "text-red-600"
                        }`}
                      >
                        7 students absent today.
                      </span>{" "}
                      <span
                        className={`${
                          settings.darkMode
                            ? "text-orange-400"
                            : "text-orange-600"
                        }`}
                      >
                        3 of them have &lt;70% overall attendance.
                      </span>
                    </p>
                  </div>

                  {/* CSS Animations */}
                  <style jsx>{`
                    @keyframes fillCircleAbsent {
                      0% {
                        stroke-dashoffset: 301.59;
                      }
                      100% {
                        stroke-dashoffset: ${301.59 - 15.6 * 3.01};
                      }
                    }
                  `}</style>
                </div>
              </div>
            </div>

            {/* Full-width Student Table */}
            <div
              className={`mt-6 rounded-lg border transition-all duration-300 shadow-lg hover:shadow-xl ${
                settings.darkMode
                  ? "bg-gray-800/70 border-gray-700/50 backdrop-blur-md"
                  : "bg-white/70 border-gray-200/50 backdrop-blur-md"
              } overflow-hidden relative z-10`}
            >
              <div
                className={`px-6 py-4 border-b transition-all duration-300 relative z-20 ${
                  settings.darkMode
                    ? "bg-gray-700/60 border-gray-600/50 backdrop-blur-sm"
                    : "bg-gray-50/60 border-gray-200/50 backdrop-blur-sm"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3
                    className={`text-lg font-bold transition-colors duration-300 ${
                      settings.darkMode ? "text-white" : "text-gray-800"
                    }`}
                  >
                    Student Attendance Details
                  </h3>
                  <div className="relative z-50" ref={dropdownRef}>
                    <button
                      onClick={() => setExportDropdownOpen(!exportDropdownOpen)}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 shadow-sm hover:shadow-md ${
                        settings.darkMode
                          ? "bg-blue-600 text-white hover:bg-blue-700 border border-blue-500"
                          : "bg-blue-600 text-white hover:bg-blue-700 border border-blue-500"
                      }`}
                    >
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                      <span>Export Report</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          exportDropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {/* Dropdown Menu */}
                    {exportDropdownOpen && (
                      <div
                        className={`absolute right-0 mt-2 w-48 rounded-lg shadow-lg border z-[9999] ${
                          settings.darkMode
                            ? "bg-gray-800 border-gray-600"
                            : "bg-white border-gray-200"
                        }`}
                      >
                        <div className="py-1">
                          <button
                            onClick={() => handleExportReport("excel")}
                            className={`w-full px-4 py-3 text-left flex items-center space-x-3 transition-colors duration-200 ${
                              settings.darkMode
                                ? "text-gray-300 hover:bg-gray-700 hover:text-white"
                                : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                            }`}
                          >
                            <svg
                              className="h-4 w-4 text-green-600"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                              />
                            </svg>
                            <div>
                              <div className="font-medium">Export as Excel</div>
                              <div
                                className={`text-xs ${
                                  settings.darkMode
                                    ? "text-gray-400"
                                    : "text-gray-500"
                                }`}
                              >
                                Download CSV file
                              </div>
                            </div>
                          </button>

                          <button
                            onClick={() => handleExportReport("pdf")}
                            className={`w-full px-4 py-3 text-left flex items-center space-x-3 transition-colors duration-200 ${
                              settings.darkMode
                                ? "text-gray-300 hover:bg-gray-700 hover:text-white"
                                : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                            }`}
                          >
                            <svg
                              className="h-4 w-4 text-red-600"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                              />
                            </svg>
                            <div>
                              <div className="font-medium">Export as PDF</div>
                              <div
                                className={`text-xs ${
                                  settings.darkMode
                                    ? "text-gray-400"
                                    : "text-gray-500"
                                }`}
                              >
                                Print-ready format
                              </div>
                            </div>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Scrollable Table Container */}
              <div className="overflow-x-auto max-h-96 overflow-y-auto scrollable-hidden">
                <table className="w-full">
                  <thead
                    className={`sticky top-0 transition-all duration-300 ${
                      settings.darkMode
                        ? "bg-gray-800 text-gray-300"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider">
                        Roll No
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-bold uppercase tracking-wider">
                        Name
                      </th>
                      <th className="px-6 py-3 text-center text-xs font-bold uppercase tracking-wider">
                        Attended
                      </th>
                      <th className="px-6 py-3 text-center text-xs font-bold uppercase tracking-wider">
                        Total Classes
                      </th>
                      <th className="px-6 py-3 text-center text-xs font-bold uppercase tracking-wider">
                        <button
                          onClick={toggleSort}
                          className={`flex items-center justify-center w-full transition-all duration-300 ${
                            settings.darkMode
                              ? "text-gray-300 hover:text-white"
                              : "text-gray-700 hover:text-gray-900"
                          }`}
                          title={`Sort by attendance: ${
                            sortOrder === "none"
                              ? "Default"
                              : sortOrder === "asc"
                              ? "Low to High"
                              : "High to Low"
                          }`}
                        >
                          <span className="mr-1">Attendance %</span>
                          {sortOrder === "none" && (
                            <ArrowUpDown className="h-3 w-3" />
                          )}
                          {sortOrder === "asc" && (
                            <ArrowUp className="h-3 w-3" />
                          )}
                          {sortOrder === "desc" && (
                            <ArrowDown className="h-3 w-3" />
                          )}
                        </button>
                      </th>
                    </tr>
                  </thead>
                  <tbody
                    className={`divide-y transition-all duration-300 ${
                      settings.darkMode ? "divide-gray-700" : "divide-gray-200"
                    }`}
                  >
                    {getSortedStudents().map((student, index) => (
                      <tr
                        key={student.rollNo}
                        onClick={() => handleStudentClick(student)}
                        className={`transition-colors duration-200 cursor-pointer ${
                          settings.darkMode
                            ? "bg-gray-800/30 hover:bg-gray-700/50"
                            : "bg-white/30 hover:bg-gray-50/50"
                        } hover:shadow-sm`}
                      >
                        <td
                          className={`px-6 py-4 whitespace-nowrap text-sm font-bold transition-colors duration-300 ${
                            settings.darkMode
                              ? "text-blue-400"
                              : "text-blue-600"
                          }`}
                        >
                          {student.rollNo}
                        </td>
                        <td
                          className={`px-6 py-4 whitespace-nowrap text-sm font-medium transition-colors duration-300 ${
                            settings.darkMode ? "text-white" : "text-gray-900"
                          }`}
                        >
                          {student.name}
                        </td>
                        <td
                          className={`px-6 py-4 whitespace-nowrap text-sm text-center font-bold transition-colors duration-300 ${
                            settings.darkMode
                              ? "text-green-400"
                              : "text-green-600"
                          }`}
                        >
                          {student.attended}
                        </td>
                        <td
                          className={`px-6 py-4 whitespace-nowrap text-sm text-center font-medium transition-colors duration-300 ${
                            settings.darkMode
                              ? "text-gray-300"
                              : "text-gray-700"
                          }`}
                        >
                          {student.totalClasses}
                        </td>
                        <td
                          className={`px-6 py-4 whitespace-nowrap text-sm text-center font-bold ${
                            student.attendancePercent >= 85
                              ? settings.darkMode
                                ? "text-green-400"
                                : "text-green-600"
                              : student.attendancePercent >= 75
                              ? settings.darkMode
                                ? "text-blue-400"
                                : "text-blue-600"
                              : student.attendancePercent >= 65
                              ? settings.darkMode
                                ? "text-yellow-400"
                                : "text-yellow-600"
                              : settings.darkMode
                              ? "text-red-400"
                              : "text-red-600"
                          }`}
                        >
                          {student.attendancePercent.toFixed(1)}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Student Attendance History Modal */}
            {isModalOpen && selectedStudent && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div
                  className={`rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[80vh] overflow-hidden ${
                    settings.darkMode
                      ? "bg-gray-800/90 border border-gray-700/50 backdrop-blur-lg"
                      : "bg-white/90 border border-gray-200/50 backdrop-blur-lg"
                  }`}
                >
                  {/* Modal Header */}
                  <div
                    className={`px-6 py-4 border-b transition-all duration-300 ${
                      settings.darkMode
                        ? "bg-gray-700/60 border-gray-600/50 backdrop-blur-sm"
                        : "bg-gray-50/60 border-gray-200/50 backdrop-blur-sm"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h2
                          className={`text-xl font-bold transition-colors duration-300 ${
                            settings.darkMode ? "text-white" : "text-gray-800"
                          }`}
                        >
                          {selectedStudent.name}
                        </h2>
                        <p
                          className={`text-sm transition-colors duration-300 ${
                            settings.darkMode
                              ? "text-gray-400"
                              : "text-gray-600"
                          }`}
                        >
                          Roll No: {selectedStudent.rollNo} • Attendance:{" "}
                          {selectedStudent.attendancePercent}%
                        </p>
                      </div>
                      <button
                        onClick={closeModal}
                        className={`p-2 rounded-full transition-all duration-300 ${
                          settings.darkMode
                            ? "text-gray-400 hover:text-white hover:bg-gray-600"
                            : "text-gray-600 hover:text-gray-800 hover:bg-gray-100"
                        }`}
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                  </div>

                  {/* Modal Content */}
                  <div className="p-6 overflow-y-auto max-h-96">
                    <h3
                      className={`text-lg font-bold mb-4 transition-colors duration-300 ${
                        settings.darkMode ? "text-white" : "text-gray-800"
                      }`}
                    >
                      Recent Attendance History
                    </h3>

                    <div className="space-y-3">
                      {getStudentAttendanceHistory(selectedStudent).map(
                        (record, index) => (
                          <div
                            key={index}
                            className={`flex items-center justify-between p-3 rounded-lg transition-all duration-300 ${
                              settings.darkMode
                                ? "bg-gray-700/50 border border-gray-600"
                                : "bg-gray-50 border border-gray-200"
                            }`}
                          >
                            <div className="flex items-center">
                              {record.status === "Present" ? (
                                <CheckCircle className="h-5 w-5 text-green-500 mr-3" />
                              ) : (
                                <XCircle className="h-5 w-5 text-red-500 mr-3" />
                              )}
                              <div>
                                <p
                                  className={`font-medium transition-colors duration-300 ${
                                    settings.darkMode
                                      ? "text-white"
                                      : "text-gray-800"
                                  }`}
                                >
                                  {new Date(record.date).toLocaleDateString(
                                    "en-US",
                                    {
                                      weekday: "short",
                                      year: "numeric",
                                      month: "short",
                                      day: "numeric",
                                    }
                                  )}
                                </p>
                                <p
                                  className={`text-xs transition-colors duration-300 ${
                                    settings.darkMode
                                      ? "text-gray-400"
                                      : "text-gray-600"
                                  }`}
                                >
                                  {record.subject}
                                </p>
                              </div>
                            </div>
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-bold ${
                                record.status === "Present"
                                  ? settings.darkMode
                                    ? "bg-green-900/30 text-green-400"
                                    : "bg-green-100 text-green-700"
                                  : settings.darkMode
                                  ? "bg-red-900/30 text-red-400"
                                  : "bg-red-100 text-red-700"
                              }`}
                            >
                              {record.status}
                            </span>
                          </div>
                        )
                      )}
                    </div>
                  </div>

                  {/* Modal Footer */}
                  <div
                    className={`px-6 py-4 border-t transition-all duration-300 ${
                      settings.darkMode
                        ? "bg-gray-700/60 border-gray-600/50 backdrop-blur-sm"
                        : "bg-gray-50/60 border-gray-200/50 backdrop-blur-sm"
                    }`}
                  >
                    <div className="flex justify-between items-center text-sm">
                      <span
                        className={`transition-colors duration-300 ${
                          settings.darkMode ? "text-gray-400" : "text-gray-600"
                        }`}
                      >
                        Total: {selectedStudent.totalClasses} classes • Present:{" "}
                        {selectedStudent.attended} • Absent:{" "}
                        {selectedStudent.totalClasses -
                          selectedStudent.attended}
                      </span>
                      <button
                        onClick={closeModal}
                        className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                          settings.darkMode
                            ? "bg-gray-600 text-white hover:bg-gray-500"
                            : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                        }`}
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Class1SectionA;
