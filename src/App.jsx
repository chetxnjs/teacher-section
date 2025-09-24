import React, { useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import OverviewCard from "./components/OverviewCard";
import TodaysSchedule from "./components/TodaysSchedule";
import LowAttendanceAlert from "./components/LowAttendanceAlert";
import AttendanceAnalytics from "./components/AttendanceAnalytics";
import Settings from "./components/Settings";
import LiveAttendance from "./components/LiveAttendance";
import Class1SectionA from "./components/Class1SectionA";
import { SettingsProvider, useSettings } from "./contexts/SettingsContext";
import { BookOpen, BarChart3, TrendingUp, Calendar } from "lucide-react";

const AppContent = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [settingsTab, setSettingsTab] = useState("account");
  const { settings, getFullName, getThemeClasses } = useSettings();
  const teacherName = "Dr. Sarah Johnson";

  const handlePageChange = (page) => {
    setCurrentPage(page);
    setSidebarOpen(false); // Close sidebar when navigating
  };

  const handleNameClick = () => {
    setCurrentPage("settings");
    setSettingsTab("account");
    setSidebarOpen(false);
  };

  // If settings page is active, render it
  if (currentPage === "settings") {
    return (
      <Settings
        onBack={() => setCurrentPage("dashboard")}
        initialTab={settingsTab}
      />
    );
  }

  // If live attendance page is active, render it
  if (currentPage === "liveAttendance") {
    return (
      <LiveAttendance
        onBack={() => setCurrentPage("dashboard")}
        onPageChange={handlePageChange}
      />
    );
  }

  // If Class 1 Section A page is active, render it
  if (currentPage === "class1SectionA") {
    return (
      <Class1SectionA
        onBack={() => setCurrentPage("dashboard")}
        onPageChange={handlePageChange}
      />
    );
  }

  const subjectDetailsData = [
    { label: "Average Attendance", value: "87%" },
    { label: "Total Students", value: "145" },
    { label: "Present Today", value: "128" },
    { label: "Absent Today", value: "17", color: "text-red-200" },
  ];

  const attendanceSummaryData = [
    { label: "Average Attendance", value: "92%" },
    { label: "Total Students", value: "138" },
    { label: "Present Today", value: "127" },
    { label: "Absent Today", value: "11", color: "text-red-200" },
  ];

  const studentEngagementData = [
    { label: "Average Attendance", value: "84%" },
    { label: "Total Students", value: "152" },
    { label: "Present Today", value: "129" },
    { label: "Absent Today", value: "23", color: "text-red-200" },
  ];

  return (
    <div
      className={`h-screen overflow-hidden flex flex-col transition-all duration-300 ${
        settings.darkMode ? "bg-gray-900" : "bg-gray-50"
      }`}
    >
      <Header
        teacherName={getFullName()}
        onMenuClick={() => {}}
        onNameClick={handleNameClick}
      />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
          onPageChange={handlePageChange}
        />

        <div
          className={`flex-1 overflow-auto transition-all duration-300 ${
            settings.darkMode ? "zinc-gradient-dark" : "zinc-gradient"
          } ${sidebarOpen ? "ml-56" : "ml-14"}`}
        >
          <main className="p-3 min-h-full">
            {/* Welcome Section */}
            <div className="mb-3 text-center">
              <h1
                className={`text-3xl font-bold transition-all duration-300 ${
                  settings.darkMode ? "text-white" : "text-gray-800"
                }`}
              >
                Welcome {getFullName()}
              </h1>
            </div>

            {/* Overview Cards */}
            <div className="flex flex-wrap lg:flex-nowrap gap-3 mb-4 justify-between">
              <OverviewCard
                title="BCA-1"
                icon={BookOpen}
                data={subjectDetailsData}
                gradient="from-blue-400 to-blue-600"
              />
              <OverviewCard
                title="BCA-2"
                icon={BarChart3}
                data={attendanceSummaryData}
                gradient="from-green-500 to-green-700"
              />
              <OverviewCard
                title="BCA-3"
                icon={TrendingUp}
                data={studentEngagementData}
                gradient="from-purple-500 to-purple-700"
              />
            </div>

            {/* Schedule and Alerts Section */}
            <div className="flex flex-wrap lg:flex-nowrap gap-3 justify-between mb-4">
              <div className="flex-1">
                <TodaysSchedule />
              </div>
              <div className="flex-1">
                <LowAttendanceAlert />
              </div>
            </div>

            {/* Attendance Analytics Section */}
            <div className="w-full">
              <AttendanceAnalytics />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <SettingsProvider>
      <AppContent />
    </SettingsProvider>
  );
}

export default App;
