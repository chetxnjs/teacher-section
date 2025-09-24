import React from 'react';
import { PieChart, TrendingUp, BarChart, Activity } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';

const AttendanceStatsGraph = ({ selectedFilter, attendanceData }) => {
  const { settings } = useSettings();

  // Calculate statistics based on attendance data
  const getStatistics = () => {
    const stats = {
      totalStudents: attendanceData.reduce((sum, cls) => sum + cls.total, 0),
      totalPresent: attendanceData.reduce((sum, cls) => sum + cls.present, 0),
      totalAbsent: attendanceData.reduce((sum, cls) => sum + cls.absent, 0),
      averageAttendance: 0,
      highestAttendance: { class: '', percentage: 0 },
      lowestAttendance: { class: '', percentage: 100 }
    };

    // Calculate average attendance and find highest/lowest
    const classPerformance = attendanceData.map(cls => {
      const percentage = Math.round((cls.present / cls.total) * 100);
      return { class: cls.className, percentage, present: cls.present, total: cls.total };
    });

    stats.averageAttendance = Math.round(classPerformance.reduce((sum, cls) => sum + cls.percentage, 0) / classPerformance.length);
    
    stats.highestAttendance = classPerformance.reduce((highest, current) => 
      current.percentage > highest.percentage ? current : highest
    );
    
    stats.lowestAttendance = classPerformance.reduce((lowest, current) => 
      current.percentage < lowest.percentage ? current : lowest
    );

    return { ...stats, classPerformance };
  };

  const stats = getStatistics();

  // Donut chart for overall attendance
  const DonutChart = () => {
    const percentage = Math.round((stats.totalPresent / stats.totalStudents) * 100);
    const circumference = 2 * Math.PI * 35;
    const strokeDasharray = `${(percentage / 100) * circumference} ${circumference}`;

    return (
      <div className="flex flex-col items-center">
        <div className="relative w-24 h-24">
          <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 76 76">
            {/* Background circle */}
            <circle
              cx="38"
              cy="38"
              r="35"
              stroke={settings.darkMode ? "rgba(75, 85, 99, 0.3)" : "rgba(229, 231, 235, 1)"}
              strokeWidth="5"
              fill="transparent"
            />
            {/* Progress circle */}
            <circle
              cx="38"
              cy="38"
              r="35"
              stroke={settings.darkMode ? "#10b981" : "#059669"}
              strokeWidth="5"
              fill="transparent"
              strokeDasharray={strokeDasharray}
              strokeLinecap="round"
              strokeDashoffset="0"
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          {/* Center text */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className={`text-xl font-bold transition-colors duration-300 ${
                settings.darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                {percentage}%
              </div>
              <div className={`text-xs transition-colors duration-300 ${
                settings.darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                Overall
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Mini bar chart for class comparison
  const MiniBarChart = () => {
    const maxPresent = Math.max(...stats.classPerformance.map(cls => cls.present));
    
    return (
      <div className="space-y-3">
        {stats.classPerformance.map((cls, index) => (
          <div key={index} className="flex items-center space-x-3">
            <div className={`w-12 text-xs font-medium transition-colors duration-300 ${
              settings.darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              {cls.class}
            </div>
            <div className="flex-1">
              <div className={`h-4 rounded-full transition-all duration-300 ${
                settings.darkMode ? 'bg-gray-700' : 'bg-gray-200'
              }`}>
                <div
                  className="h-4 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-700 ease-out"
                  style={{ width: `${(cls.present / maxPresent) * 100}%` }}
                />
              </div>
            </div>
            <div className={`text-xs font-semibold w-10 text-right transition-colors duration-300 ${
              settings.darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              {cls.percentage}%
            </div>
          </div>
        ))}
      </div>
    );
  };

  const getPeriodTitle = () => {
    const titles = {
      '1D': 'Today\'s Statistics',
      '1W': 'Weekly Statistics',
      '1M': 'Monthly Statistics',
      '6M': '6-Month Statistics',
      '1Y': 'Yearly Statistics'
    };
    return titles[selectedFilter] || 'Statistics';
  };

  return (
    <div className={`rounded-xl shadow-lg p-6 h-fit max-h-[600px] overflow-y-auto scrollable-hidden transition-all duration-300 ${
      settings.darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
    }`}>
      {/* Header */}
      <div className="flex items-center mb-6">
        <Activity className="h-6 w-6 text-purple-600 mr-3" />
        <h3 className={`text-xl font-bold transition-colors duration-300 ${
          settings.darkMode ? 'text-white' : 'text-gray-800'
        }`}>
          {getPeriodTitle()}
        </h3>
      </div>

      {/* Main Statistics Grid */}
      <div className="space-y-6 mb-6">
        {/* Donut Chart */}
        <div className="flex flex-col items-center">
          <DonutChart />
          <div className="mt-3 text-center">
            <div className={`text-sm font-medium transition-colors duration-300 ${
              settings.darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              {stats.totalPresent.toLocaleString()} / {stats.totalStudents.toLocaleString()} Present
            </div>
          </div>
        </div>

        {/* Class Performance Bars */}
        <div>
          <h4 className={`text-sm font-semibold mb-3 transition-colors duration-300 ${
            settings.darkMode ? 'text-gray-300' : 'text-gray-700'
          }`}>
            Class Performance
          </h4>
          <MiniBarChart />
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 gap-3">
        {/* Average Attendance */}
        <div className={`p-3 rounded-lg transition-all duration-300 ${
          settings.darkMode ? 'bg-gray-700' : 'bg-blue-50'
        }`}>
          <div className="flex items-center space-x-2 mb-1">
            <BarChart className={`h-3 w-3 ${
              settings.darkMode ? 'text-blue-400' : 'text-blue-600'
            }`} />
            <div className={`text-xs font-medium transition-colors duration-300 ${
              settings.darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Average
            </div>
          </div>
          <div className={`text-lg font-bold transition-colors duration-300 ${
            settings.darkMode ? 'text-blue-400' : 'text-blue-600'
          }`}>
            {stats.averageAttendance}%
          </div>
        </div>

        {/* Highest Attendance */}
        <div className={`p-3 rounded-lg transition-all duration-300 ${
          settings.darkMode ? 'bg-gray-700' : 'bg-green-50'
        }`}>
          <div className="flex items-center space-x-2 mb-1">
            <TrendingUp className={`h-3 w-3 ${
              settings.darkMode ? 'text-green-400' : 'text-green-600'
            }`} />
            <div className={`text-xs font-medium transition-colors duration-300 ${
              settings.darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Highest
            </div>
          </div>
          <div className={`text-lg font-bold transition-colors duration-300 ${
            settings.darkMode ? 'text-green-400' : 'text-green-600'
          }`}>
            {stats.highestAttendance.percentage}%
          </div>
          <div className={`text-xs transition-colors duration-300 ${
            settings.darkMode ? 'text-gray-400' : 'text-gray-500'
          }`}>
            {stats.highestAttendance.class}
          </div>
        </div>

        {/* Lowest Attendance */}
        <div className={`p-3 rounded-lg transition-all duration-300 ${
          settings.darkMode ? 'bg-gray-700' : 'bg-red-50'
        }`}>
          <div className="flex items-center space-x-2 mb-1">
            <PieChart className={`h-3 w-3 ${
              settings.darkMode ? 'text-red-400' : 'text-red-600'
            }`} />
            <div className={`text-xs font-medium transition-colors duration-300 ${
              settings.darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Lowest
            </div>
          </div>
          <div className={`text-lg font-bold transition-colors duration-300 ${
            settings.darkMode ? 'text-red-400' : 'text-red-600'
          }`}>
            {stats.lowestAttendance.percentage}%
          </div>
          <div className={`text-xs transition-colors duration-300 ${
            settings.darkMode ? 'text-gray-400' : 'text-gray-500'
          }`}>
            {stats.lowestAttendance.class}
          </div>
        </div>

        {/* Total Students */}
        <div className={`p-3 rounded-lg transition-all duration-300 ${
          settings.darkMode ? 'bg-gray-700' : 'bg-purple-50'
        }`}>
          <div className="flex items-center space-x-2 mb-1">
            <Activity className={`h-3 w-3 ${
              settings.darkMode ? 'text-purple-400' : 'text-purple-600'
            }`} />
            <div className={`text-xs font-medium transition-colors duration-300 ${
              settings.darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Total
            </div>
          </div>
          <div className={`text-lg font-bold transition-colors duration-300 ${
            settings.darkMode ? 'text-purple-400' : 'text-purple-600'
          }`}>
            {stats.totalStudents.toLocaleString()}
          </div>
          <div className={`text-xs transition-colors duration-300 ${
            settings.darkMode ? 'text-gray-400' : 'text-gray-500'
          }`}>
            Students
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceStatsGraph;