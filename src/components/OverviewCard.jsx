import React from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

// Simple Pie Chart Component
const PieChart = ({ present, absent, total, title }) => {
  const percentage = (present / total) * 100;
  const circumference = 2 * Math.PI * 42; // 2 * π * radius (42)
  const strokeDasharray = `${(percentage / 100) * circumference} ${circumference}`;
  
  // Mock data for last month comparison (in real app, this would come from API)
  const getLastMonthComparison = (currentTitle) => {
    const comparisons = {
      "BCA-1": { lastMonth: 82, trend: "up" },
      "BCA-2": { lastMonth: 89, trend: "up" },
      "BCA-3": { lastMonth: 87, trend: "down" }
    };
    return comparisons[currentTitle] || { lastMonth: 85, trend: "same" };
  };
  
  const comparison = getLastMonthComparison(title);
  const currentPercentage = Math.round(percentage);
  const difference = currentPercentage - comparison.lastMonth;
  const showComparison = title === "BCA-1" || title === "BCA-2" || title === "BCA-3";
  
  return (
    <div className="flex flex-col items-center">
      {/* Pie Chart */}
      <div className="relative w-24 h-24 flex-shrink-0 overflow-hidden">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 92 92">
          {/* Background circle */}
          <circle
            cx="46"
            cy="46"
            r="42"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="6"
            fill="transparent"
          />
          {/* Progress circle */}
          <circle
            cx="46"
            cy="46"
            r="42"
            stroke="rgba(255,255,255,1)"
            strokeWidth="6"
            fill="transparent"
            strokeDasharray={strokeDasharray}
            strokeLinecap="round"
            strokeDashoffset="0"
            className="transition-all duration-1000 ease-out"
            style={{
              filter: 'drop-shadow(0 0 3px rgba(255,255,255,0.5))'
            }}
          />
        </svg>
        {/* Center text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-xl font-bold text-white">{currentPercentage}%</div>
            <div className="text-sm text-white opacity-80">Present</div>
          </div>
        </div>
      </div>
      
      {/* MoM Growth below circle - for BCA-1, BCA-2, and BCA-3 */}
      {showComparison && (
        <div className="mt-2 text-center">
          <div className={`flex items-center justify-center space-x-1 text-xs font-semibold ${
            difference > 0 ? 'text-green-300' : 
            difference < 0 ? 'text-red-300' : 'text-white'
          }`}>
            {difference > 0 ? (
              <><TrendingUp className="h-3 w-3" /> <span>+{Math.abs(difference)}%</span></>
            ) : difference < 0 ? (
              <><TrendingDown className="h-3 w-3" /> <span>{difference}%</span></>
            ) : (
              <><Minus className="h-3 w-3" /> <span>{difference}%</span></>
            )}
          </div>
          <div className="text-xs text-white opacity-60">vs last month</div>
        </div>
      )}
    </div>
  );
};

const OverviewCard = ({
  title,
  icon: Icon,
  data,
  gradient,
}) => {
  // Extract attendance data for pie chart
  const totalStudents = parseInt(data.find(item => item.label === "Total Students")?.value || "0");
  const presentToday = parseInt(data.find(item => item.label === "Present Today")?.value || "0");
  const absentToday = parseInt(data.find(item => item.label === "Absent Today")?.value || "0");
  
  const attendanceData = {
    total: totalStudents,
    present: presentToday,
    absent: absentToday
  };
  
  return (
    <div
      className={`bg-gradient-to-br ${gradient} rounded-lg p-4 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 flex-1`}
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-base font-semibold">{title}</h3>
        <Icon className="h-6 w-6 opacity-80" />
      </div>
      
      {/* Layout with pie chart for all cards */}
      <div className="flex items-center justify-between">
        {/* Left side - Text details */}
        <div className="space-y-3 flex-1">
          {data.filter(item => item.label !== "Average Attendance").map((item, index) => (
            <div key={index} className="flex justify-between items-center">
              <span className="text-sm font-bold opacity-90">{item.label}:</span>
              <span className={`font-bold text-base ${item.color || "text-white"}`}>
                {item.value}
              </span>
            </div>
          ))}
        </div>
        
        {/* Right side - Pie chart */}
        <div className="ml-4 flex items-center justify-center flex-shrink-0 overflow-hidden">
          <PieChart 
            present={attendanceData.present}
            absent={attendanceData.absent}
            total={attendanceData.total}
            title={title}
          />
        </div>
      </div>
    </div>
  );
};

export default OverviewCard;
