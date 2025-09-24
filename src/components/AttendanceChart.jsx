import React, { useState } from "react";
import { BarChart3, Calendar } from "lucide-react";
import { useSettings } from '../contexts/SettingsContext';

const AttendanceChart = ({ selectedFilter, setSelectedFilter, attendanceData }) => {
  const { settings } = useSettings();

  // If no props provided, use internal state (backward compatibility)
  const [internalFilter, setInternalFilter] = useState('1D');
  const currentFilter = selectedFilter || internalFilter;
  const handleFilterChange = setSelectedFilter || setInternalFilter;

  // Generate different data based on selected filter (fallback if no attendanceData provided)
  const getAttendanceData = (period) => {
    const baseData = {
      '1D': [
        { className: 'BCA-1', present: 28, absent: 7, total: 35 },
        { className: 'BCA-2', present: 32, absent: 3, total: 35 },
        { className: 'BCA-3', present: 25, absent: 10, total: 35 }
      ],
      '1W': [
        { className: 'BCA-1', present: 180, absent: 45, total: 225 },
        { className: 'BCA-2', present: 210, absent: 15, total: 225 },
        { className: 'BCA-3', present: 165, absent: 60, total: 225 }
      ],
      '1M': [
        { className: 'BCA-1', present: 680, absent: 170, total: 850 },
        { className: 'BCA-2', present: 720, absent: 130, total: 850 },
        { className: 'BCA-3', present: 650, absent: 200, total: 850 }
      ],
      '6M': [
        { className: 'BCA-1', present: 4200, absent: 1050, total: 5250 },
        { className: 'BCA-2', present: 4500, absent: 750, total: 5250 },
        { className: 'BCA-3', present: 3900, absent: 1350, total: 5250 }
      ],
      '1Y': [
        { className: 'BCA-1', present: 8400, absent: 2100, total: 10500 },
        { className: 'BCA-2', present: 9000, absent: 1500, total: 10500 },
        { className: 'BCA-3', present: 7800, absent: 2700, total: 10500 }
      ]
    };

    return baseData[period].map((item) => {
      // Simple, clear colors that match the zinc gradient background
      // Present = Emerald (success/positive), Absent = Red (alert/negative)
      return {
        ...item,
        presentColor: settings.darkMode ? 'bg-emerald-500' : 'bg-emerald-600',
        absentColor: settings.darkMode ? 'bg-red-500' : 'bg-red-600'
      };
    });
  };

  const currentAttendanceData = attendanceData || getAttendanceData(currentFilter);
  const maxStudents = Math.max(...currentAttendanceData.map(data => Math.max(data.present, data.absent)));

  const filterOptions = [
    { value: '1D', label: '1D', description: 'Today\'s data' },
    { value: '1W', label: '1W', description: 'Last 7 days' },
    { value: '1M', label: '1M', description: 'Last 30 days' },
    { value: '6M', label: '6M', description: 'Last 6 months' },
    { value: '1Y', label: '1Y', description: 'Last 12 months' }
  ];

  const getPeriodTitle = () => {
    const titles = {
      '1D': 'Today\'s Attendance Overview',
      '1W': 'Weekly Attendance Overview',
      '1M': 'Monthly Attendance Overview', 
      '6M': '6-Month Attendance Overview',
      '1Y': 'Yearly Attendance Overview'
    };
    return titles[currentFilter];
  };

  const getPeriodDescription = () => {
    const descriptions = {
      '1D': 'Today\'s Class Attendance - Present vs Absent Students',
      '1W': 'Weekly Class Attendance - Present vs Absent Students (Last 7 Days)',
      '1M': 'Monthly Class Attendance - Present vs Absent Students (Last 30 Days)',
      '6M': '6-Month Class Attendance - Present vs Absent Students',
      '1Y': 'Yearly Class Attendance - Present vs Absent Students'
    };
    return descriptions[currentFilter];
  };

  return (
    <div className={`rounded-xl shadow-lg p-3 h-fit transition-all duration-300 ${
      settings.darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
    }`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center">
          <BarChart3 className="h-6 w-6 text-indigo-600 mr-3" />
          <h3 className={`text-xl font-bold transition-colors duration-300 ${
            settings.darkMode ? 'text-white' : 'text-gray-800'
          }`}>
            {getPeriodTitle()}
          </h3>
        </div>
        
        {/* Filter Options */}
        <div className="flex items-center space-x-2">
          <Calendar className={`h-5 w-5 transition-colors duration-300 ${
            settings.darkMode ? 'text-gray-400' : 'text-gray-600'
          }`} />
          <div className="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-1 space-x-1">
            {filterOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => handleFilterChange(option.value)}
                className={`px-2 py-1 rounded-md text-xs font-medium transition-all duration-300 ${
                  currentFilter === option.value
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : settings.darkMode
                      ? 'text-gray-100 hover:text-white hover:bg-gray-600'
                      : 'text-gray-800 hover:text-gray-900 hover:bg-gray-200'
                }`}
                title={option.description}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={`text-sm mb-3 transition-colors duration-300 ${
        settings.darkMode ? 'text-gray-300' : 'text-gray-600'
      }`}>
        {getPeriodDescription()}
      </div>

      {/* Bar Graph Section with Horizontal Scroll */}
      <div className={`rounded-lg p-2 mb-3 overflow-x-auto transition-all duration-300 ${
        settings.darkMode ? 'bg-gray-700' : 'bg-gray-50'
      }`}>
        <div className="relative h-48 min-w-[600px]">
          {/* Y-axis labels */}
          <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-500 pr-2">
            <span>{maxStudents}</span>
            <span>{Math.round(maxStudents * 0.75)}</span>
            <span>{Math.round(maxStudents * 0.5)}</span>
            <span>{Math.round(maxStudents * 0.25)}</span>
            <span>0</span>
          </div>
          
          {/* Grid lines */}
          <div className="absolute left-8 top-0 right-0 h-full">
            <div className="relative h-full">
              <div className="absolute top-0 left-0 right-0 border-t border-gray-300"></div>
              <div className="absolute top-1/4 left-0 right-0 border-t border-gray-200"></div>
              <div className="absolute top-1/2 left-0 right-0 border-t border-gray-200"></div>
              <div className="absolute top-3/4 left-0 right-0 border-t border-gray-200"></div>
              <div className="absolute bottom-0 left-0 right-0 border-t border-gray-300"></div>
            </div>
          </div>
          
          {/* Bar Groups */}
          <div className="absolute left-8 bottom-0 right-0 h-full flex items-end justify-evenly px-4">
            {currentAttendanceData.map((classData, classIndex) => (
              <div key={classIndex} className="flex flex-col items-center">
                {/* Group of 2 bars for each class (Present and Absent) */}
                <div className="flex items-end space-x-1">
                  {/* Present Students Bar */}
                  <div className="relative group">
                    <div
                      className={`${classData.presentColor} w-8 rounded-t-lg transition-all duration-500 ease-in-out hover:opacity-80 cursor-pointer shadow-sm`}
                      style={{ height: `${Math.max(2, (classData.present / maxStudents) * 140)}px` }}
                    >
                      {/* Student count label on top of bar */}
                      <div className={`absolute -top-5 left-1/2 transform -translate-x-1/2 text-xs font-semibold transition-colors duration-300 ${
                        settings.darkMode ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {classData.present > 999 ? `${(classData.present / 1000).toFixed(1)}k` : classData.present}
                      </div>
                    </div>
                    
                    {/* Tooltip on hover */}
                    <div className={`absolute left-1/2 transform -translate-x-1/2 hidden group-hover:block text-white text-xs rounded py-2 px-3 whitespace-nowrap z-10 transition-all duration-300 ${
                      settings.darkMode ? 'bg-gray-900' : 'bg-gray-800'
                    }`} 
                         style={{
                           bottom: classData.present > maxStudents * 0.75 ? 'auto' : '100%',
                           top: classData.present > maxStudents * 0.75 ? '100%' : 'auto',
                           marginBottom: classData.present > maxStudents * 0.75 ? '0' : '8px',
                           marginTop: classData.present > maxStudents * 0.75 ? '8px' : '0'
                         }}>
                      <div className="font-semibold">{classData.className} - Present</div>
                      <div>Students: {classData.present.toLocaleString()}</div>
                      <div>Total: {classData.total.toLocaleString()}</div>
                      <div>Percentage: {Math.round((classData.present / classData.total) * 100)}%</div>
                    </div>
                  </div>
                  
                  {/* Absent Students Bar */}
                  <div className="relative group">
                    <div
                      className={`${classData.absentColor} w-8 rounded-t-lg transition-all duration-500 ease-in-out hover:opacity-80 cursor-pointer shadow-sm`}
                      style={{ height: `${Math.max(2, (classData.absent / maxStudents) * 140)}px` }}
                    >
                      {/* Student count label on top of bar */}
                      <div className={`absolute -top-5 left-1/2 transform -translate-x-1/2 text-xs font-semibold transition-colors duration-300 ${
                        settings.darkMode ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {classData.absent > 999 ? `${(classData.absent / 1000).toFixed(1)}k` : classData.absent}
                      </div>
                    </div>
                    
                    {/* Tooltip on hover */}
                    <div className={`absolute left-1/2 transform -translate-x-1/2 hidden group-hover:block text-white text-xs rounded py-2 px-3 whitespace-nowrap z-10 transition-all duration-300 ${
                      settings.darkMode ? 'bg-gray-900' : 'bg-gray-800'
                    }`} 
                         style={{
                           bottom: classData.absent > maxStudents * 0.75 ? 'auto' : '100%',
                           top: classData.absent > maxStudents * 0.75 ? '100%' : 'auto',
                           marginBottom: classData.absent > maxStudents * 0.75 ? '0' : '8px',
                           marginTop: classData.absent > maxStudents * 0.75 ? '8px' : '0'
                         }}>
                      <div className="font-semibold">{classData.className} - Absent</div>
                      <div>Students: {classData.absent.toLocaleString()}</div>
                      <div>Total: {classData.total.toLocaleString()}</div>
                      <div>Percentage: {Math.round((classData.absent / classData.total) * 100)}%</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Class Labels - Equal spacing */}
        <div className="flex justify-evenly mt-2 px-4">
          {currentAttendanceData.map((classData, index) => (
            <div key={index} className={`text-sm font-medium text-center transition-colors duration-300 ${
              settings.darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              {classData.className}
            </div>
          ))}
        </div>
        
        {/* Legend - Present and Absent */}
        <div className="flex justify-center mt-1 space-x-6">
          <div className="flex items-center space-x-2">
            <div className={`w-4 h-4 rounded shadow-sm ${
              settings.darkMode ? 'bg-emerald-500' : 'bg-emerald-600'
            }`}></div>
            <span className={`text-sm font-medium transition-colors duration-300 ${
              settings.darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>Present Students</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className={`w-4 h-4 rounded shadow-sm ${
              settings.darkMode ? 'bg-red-500' : 'bg-red-600'
            }`}></div>
            <span className={`text-sm font-medium transition-colors duration-300 ${
              settings.darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>Absent Students</span>
          </div>
        </div>
      </div>

      {/* Scrollable Today's Detailed Breakdown */}
      <div className={`rounded-lg p-2 max-h-48 overflow-y-auto scrollable-hidden transition-all duration-300 ${
        settings.darkMode ? 'bg-gray-700' : 'bg-indigo-50'
      }`}>
        <h4 className={`font-semibold mb-2 transition-colors duration-300 ${
          settings.darkMode ? 'text-white' : 'text-indigo-800'
        }`}>
          {currentFilter === '1D' ? 'Today\'s Class Summary (Sep 19)' : `${filterOptions.find(f => f.value === currentFilter)?.label} Summary`}
        </h4>
        <div className="grid grid-cols-3 gap-4">
          {currentAttendanceData.map((classData, index) => (
            <div key={index} className="text-center">
              <div className={`text-lg font-bold transition-colors duration-300 ${
                settings.darkMode ? 'text-blue-400' : 'text-blue-600'
              }`}>
                {classData.className}
              </div>
              <div className={`text-sm transition-colors duration-300 ${
                settings.darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                Present: {classData.present.toLocaleString()} | Absent: {classData.absent.toLocaleString()}
              </div>
              <div className={`text-xs transition-colors duration-300 ${
                settings.darkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>
                Total: {classData.total.toLocaleString()} students
              </div>
              <div className={`text-xs font-medium mt-1 transition-colors duration-300 ${
                settings.darkMode ? 'text-green-400' : 'text-green-600'
              }`}>
                {Math.round((classData.present / classData.total) * 100)}% Present
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AttendanceChart;
