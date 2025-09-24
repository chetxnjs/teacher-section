import React, { useState } from "react";
import { AlertTriangle, User, ArrowUpDown } from "lucide-react";

const LowAttendanceAlert = () => {
  const [sortOrder, setSortOrder] = useState('none'); // 'none', 'asc', 'desc'
  
  const lowAttendanceStudents = [
    {
      name: "John Smith",
      class: "BCA 1st Year (A)",
      subject: "Programming in C",
      attendanceRate: 68,
      daysAbsent: 8,
    },
    {
      name: "Emily Johnson",
      class: "BCA 2nd Year (B)",
      subject: "Database Management System",
      attendanceRate: 72,
      daysAbsent: 6,
    },
    {
      name: "Michael Davis",
      class: "BCA 2nd Year (C)",
      subject: "Database Management System",
      attendanceRate: 65,
      daysAbsent: 9,
    },
  ];

  // Sort function
  const getSortedStudents = () => {
    if (sortOrder === 'none') {
      return lowAttendanceStudents;
    }
    
    const sorted = [...lowAttendanceStudents].sort((a, b) => {
      if (sortOrder === 'asc') {
        return a.attendanceRate - b.attendanceRate;
      } else {
        return b.attendanceRate - a.attendanceRate;
      }
    });
    
    return sorted;
  };

  // Toggle sort order
  const toggleSort = () => {
    if (sortOrder === 'none') {
      setSortOrder('asc');
    } else if (sortOrder === 'asc') {
      setSortOrder('desc');
    } else {
      setSortOrder('none');
    }
  };

  // Get color based on attendance rate
  const getAttendanceColor = (rate) => {
    if (rate >= 70) {
      return 'text-red-500'; // Light red for 70-74%
    } else if (rate >= 65) {
      return 'text-red-600'; // Medium red for 65-69%
    } else if (rate >= 60) {
      return 'text-red-700'; // Darker red for 60-64%
    } else {
      return 'text-red-800'; // Darkest red for below 60%
    }
  };

  const sortedStudents = getSortedStudents();

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center mb-6">
        <AlertTriangle className="h-6 w-6 text-amber-600 mr-3" />
        <h3 className="text-xl font-bold text-gray-800">
          Low Attendance Alerts
        </h3>
      </div>

      <div className="text-sm text-gray-600 mb-4">
        Students with attendance below 75%
      </div>

      <div className="overflow-x-auto max-h-96 overflow-y-auto scrollable-hidden">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg">
          <thead className="bg-amber-50 sticky top-0">
            <tr>
              <th className="px-3 py-2 text-left text-xs font-medium text-amber-800 uppercase tracking-wider border-b">
                Class/Section
              </th>
              <th className="px-3 py-2 text-left text-xs font-medium text-amber-800 uppercase tracking-wider border-b">
                Subject
              </th>
              <th className="px-3 py-2 text-left text-xs font-medium text-amber-800 uppercase tracking-wider border-b">
                <div className="flex items-center">
                  <User className="h-4 w-4 mr-2" />
                  Student
                </div>
              </th>
              <th className="px-3 py-2 text-left text-xs font-medium text-amber-800 uppercase tracking-wider border-b">
                <button
                  onClick={toggleSort}
                  className="flex items-center hover:text-amber-900 transition-colors"
                  title={`Sort by attendance: ${sortOrder === 'none' ? 'Default' : sortOrder === 'asc' ? 'Low to High' : 'High to Low'}`}
                >
                  <ArrowUpDown className="h-4 w-4 mr-1" />
                  Attendance
                </button>
              </th>
              <th className="px-3 py-2 text-left text-xs font-medium text-amber-800 uppercase tracking-wider border-b">
                Days Absent
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {sortedStudents.map((student, index) => (
              <tr key={index} className="hover:bg-amber-50 transition-colors">
                <td className="px-3 py-3 text-sm text-gray-600">
                  <div className="break-words">{student.class}</div>
                </td>
                <td className="px-3 py-3">
                  <div className="text-sm font-bold text-gray-900 break-words leading-tight">{student.subject}</div>
                </td>
                <td className="px-3 py-3 text-sm font-semibold text-gray-800">
                  <div className="break-words">{student.name}</div>
                </td>
                <td className="px-3 py-3">
                  <span className={`text-sm font-semibold ${getAttendanceColor(student.attendanceRate)}`}>
                    {student.attendanceRate}%
                  </span>
                </td>
                <td className="px-3 py-3 text-sm font-semibold text-red-600">
                  {student.daysAbsent} days
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LowAttendanceAlert;
