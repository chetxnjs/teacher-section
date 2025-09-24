import React, { useState, useEffect } from "react";
import {
  QrCode,
  Clock,
  BookOpen,
  Users,
  GraduationCap,
  X,
  CheckCircle,
  Play,
} from "lucide-react";
import QRCodeReact from "react-qr-code";
import { useSettings } from "../contexts/SettingsContext";
import Header from "./Header";
import Sidebar from "./Sidebar";
import LogoLoader from "./LogoLoader";

const LiveAttendance = ({ onBack, onPageChange }) => {
  const { settings } = useSettings();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // QR Code generation filters
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedSection, setSelectedSection] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedTimer, setSelectedTimer] = useState("1");
  const [qrCodeData, setQrCodeData] = useState(null);
  const [qrCodeUrl, setQrCodeUrl] = useState("");
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [isExpired, setIsExpired] = useState(false);
  const [attendanceList, setAttendanceList] = useState([]);
  const [timerStarted, setTimerStarted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handlePageChange = (page) => {
    if (page === "dashboard") {
      onBack();
    } else if (onPageChange) {
      // Pass through other page navigation to parent
      onPageChange(page);
    }
    setSidebarOpen(false); // Close sidebar when navigating
  };

  // Timer effect
  useEffect(() => {
    let timer;
    if (qrCodeData && timeRemaining > 0 && timerStarted) {
      timer = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            setIsExpired(true);
            setTimerStarted(false);
            // Start loading animation
            setIsLoading(true);
            // Simulate loading time before showing results
            setTimeout(() => {
              generateMockAttendance();
              setIsLoading(false);
            }, 3000); // 3 seconds loading time
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [qrCodeData, timeRemaining, timerStarted]);

  // Reset section when subject changes and check availability
  useEffect(() => {
    if (!selectedSubject.startsWith("Database Management System")) {
      const availableSections = getAvailableSections();
      if (selectedSection && !availableSections.includes(selectedSection)) {
        setSelectedSection("");
      }
    }
  }, [selectedSubject]);

  // Generate mock attendance data for demonstration
  const generateMockAttendance = () => {
    const mockStudents = [
      { id: 1, name: "John Smith", rollNo: "BCA001" },
      { id: 2, name: "Sarah Johnson", rollNo: "BCA002" },
      { id: 3, name: "Michael Brown", rollNo: "BCA003" },
      { id: 4, name: "Emily Davis", rollNo: "BCA004" },
      { id: 5, name: "David Wilson", rollNo: "BCA005" },
      { id: 6, name: "Jessica Garcia", rollNo: "BCA006" },
      { id: 7, name: "Daniel Martinez", rollNo: "BCA007" },
      { id: 8, name: "Ashley Rodriguez", rollNo: "BCA008" },
    ];

    // Randomly select some students as present (for demo purposes)
    const presentStudents = mockStudents
      .sort(() => 0.5 - Math.random())
      .slice(0, Math.floor(Math.random() * 5) + 3); // 3-7 students

    setAttendanceList(presentStudents);
  };

  const formatTime = (seconds) => {
    if (seconds >= 60) {
      const minutes = Math.floor(seconds / 60);
      const remainingSeconds = seconds % 60;
      return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
    }
    return `0:${seconds.toString().padStart(2, "0")}`;
  };

  const handleNameClick = () => {
    // Handle name click if needed (e.g., go to settings)
    onBack();
  };

  const handleGenerateQR = () => {
    // Generate unique session ID
    const sessionId = Date.now().toString();
    const timestamp = new Date().toISOString();

    // Extract base subject name (remove section info if present)
    const baseSubject = selectedSubject.startsWith("Database Management System")
      ? "Database Management System"
      : selectedSubject;

    // Create QR code data object
    const qrData = {
      sessionId,
      class: selectedClass,
      section: selectedSection,
      subject: baseSubject,
      timer: selectedTimer,
      timestamp,
      type: "attendance",
    };

    // Create URL for QR code (this would typically be your attendance submission endpoint)
    const attendanceUrl = `https://trackmate.app/attendance/${sessionId}`;

    // Set timer duration in seconds but don't start it
    const timerInSeconds = parseFloat(selectedTimer) * 60;

    setQrCodeData(qrData);
    setQrCodeUrl(attendanceUrl);
    setTimeRemaining(timerInSeconds);
    setIsExpired(false);
    setAttendanceList([]);
    setTimerStarted(false); // Timer not started automatically
    setIsLoading(false);

    console.log("Generated QR with:", qrData);
  };

  const handleStartTimer = () => {
    setTimerStarted(true);
  };

  const handleCancelQR = () => {
    setQrCodeData(null);
    setQrCodeUrl("");
    setTimeRemaining(0);
    setIsExpired(false);
    setAttendanceList([]);
    setTimerStarted(false);
    setIsLoading(false);
  };

  const classes = ["BCA 1st Year", "BCA 2nd Year", "BCA 3rd Year"];
  const sections = ["Section A", "Section B", "Section C"];

  // Get available sections based on selected subject
  const getAvailableSections = () => {
    if (selectedSubject.startsWith("Database Management System")) {
      // For Database Management System, section is already specified in subject name
      const sectionMatch = selectedSubject.match(/Section ([AB])/);
      if (sectionMatch) {
        return [`Section ${sectionMatch[1]}`];
      }
    }
    return sections;
  };

  // Auto-select section for Database Management System subjects
  useEffect(() => {
    if (selectedSubject.startsWith("Database Management System")) {
      const sectionMatch = selectedSubject.match(/Section ([AB])/);
      if (sectionMatch) {
        setSelectedSection(`Section ${sectionMatch[1]}`);
      }
    }
  }, [selectedSubject]);

  // Subjects from today's schedule with sections for Database Management System
  const subjects = [
    "Programming in C",
    "Database Management System - Section A",
    "Database Management System - Section B",
    "MySQL",
  ];
  const timerOptions = [
    { value: "0.5", label: "30 seconds" },
    { value: "1", label: "1 minute" },
    { value: "2", label: "2 minutes" },
    { value: "3", label: "3 minutes" },
    { value: "4", label: "4 minutes" },
    { value: "5", label: "5 minutes" },
  ];

  return (
    <div
      className={`min-h-screen transition-all duration-300 ${
        settings.darkMode ? "bg-gray-900" : "bg-gray-50"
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
          <main className="p-6">
            {/* Main content area */}
            <div
              className={`rounded-xl shadow-lg p-8 transition-all duration-300 ${
                settings.darkMode
                  ? "bg-gray-800/50 text-white border border-gray-700"
                  : "bg-white/50 text-gray-800 border border-gray-200"
              } backdrop-blur-sm`}
            >
              {/* Header Section */}
              <div className="mb-8 text-center">
                <h1
                  className={`text-3xl font-bold mb-4 transition-colors duration-300 ${
                    settings.darkMode ? "text-white" : "text-gray-800"
                  }`}
                >
                  Live Attendance QR Generator
                </h1>
                <p
                  className={`text-lg transition-colors duration-300 ${
                    settings.darkMode ? "text-gray-300" : "text-gray-600"
                  }`}
                >
                  Configure attendance parameters and generate QR code for
                  students
                </p>
              </div>

              {/* Filters Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {/* Class Filter */}
                <div>
                  <label
                    className={`block text-sm font-medium mb-2 transition-colors duration-300 ${
                      settings.darkMode ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    <GraduationCap className="inline h-4 w-4 mr-2" />
                    Class
                  </label>
                  <select
                    value={selectedClass}
                    onChange={(e) => setSelectedClass(e.target.value)}
                    className={`w-full p-3 border rounded-lg transition-all duration-300 ${
                      settings.darkMode
                        ? "bg-gray-700 border-gray-600 text-white focus:border-blue-500"
                        : "bg-white border-gray-300 text-gray-900 focus:border-blue-500"
                    }`}
                  >
                    <option value="">Select Class</option>
                    {classes.map((cls) => (
                      <option key={cls} value={cls}>
                        {cls}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Section Filter */}
                <div>
                  <label
                    className={`block text-sm font-medium mb-2 transition-colors duration-300 ${
                      settings.darkMode ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    <Users className="inline h-4 w-4 mr-2" />
                    Section
                  </label>
                  <select
                    value={selectedSection}
                    onChange={(e) => setSelectedSection(e.target.value)}
                    className={`w-full p-3 border rounded-lg transition-all duration-300 ${
                      settings.darkMode
                        ? "bg-gray-700 border-gray-600 text-white focus:border-blue-500"
                        : "bg-white border-gray-300 text-gray-900 focus:border-blue-500"
                    }`}
                  >
                    <option value="">Select Section</option>
                    {getAvailableSections().map((section) => (
                      <option key={section} value={section}>
                        {section}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Subject Filter */}
                <div>
                  <label
                    className={`block text-sm font-medium mb-2 transition-colors duration-300 ${
                      settings.darkMode ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    <BookOpen className="inline h-4 w-4 mr-2" />
                    Subject
                  </label>
                  <select
                    value={selectedSubject}
                    onChange={(e) => setSelectedSubject(e.target.value)}
                    className={`w-full p-3 border rounded-lg transition-all duration-300 ${
                      settings.darkMode
                        ? "bg-gray-700 border-gray-600 text-white focus:border-blue-500"
                        : "bg-white border-gray-300 text-gray-900 focus:border-blue-500"
                    }`}
                  >
                    <option value="">Select Subject</option>
                    {subjects.map((subject) => (
                      <option key={subject} value={subject}>
                        {subject}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Timer Filter */}
                <div>
                  <label
                    className={`block text-sm font-medium mb-2 transition-colors duration-300 ${
                      settings.darkMode ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    <Clock className="inline h-4 w-4 mr-2" />
                    Timer (minutes)
                  </label>
                  <select
                    value={selectedTimer}
                    onChange={(e) => setSelectedTimer(e.target.value)}
                    className={`w-full p-3 border rounded-lg transition-all duration-300 ${
                      settings.darkMode
                        ? "bg-gray-700 border-gray-600 text-white focus:border-blue-500"
                        : "bg-white border-gray-300 text-gray-900 focus:border-blue-500"
                    }`}
                  >
                    {timerOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Generate QR Button */}
              <div className="flex justify-end">
                <button
                  onClick={handleGenerateQR}
                  disabled={
                    !selectedClass || !selectedSection || !selectedSubject
                  }
                  className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                    !selectedClass || !selectedSection || !selectedSubject
                      ? settings.darkMode
                        ? "bg-gray-600 text-gray-400 cursor-not-allowed"
                        : "bg-gray-300 text-gray-500 cursor-not-allowed"
                      : "bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-xl"
                  }`}
                >
                  <QrCode className="h-5 w-5" />
                  <span>Generate QR Code</span>
                </button>
              </div>

              {/* Selected Parameters Display */}
              {(selectedClass || selectedSection || selectedSubject) && (
                <div
                  className={`mt-6 p-4 rounded-lg border transition-all duration-300 ${
                    settings.darkMode
                      ? "bg-gray-700/50 border-gray-600"
                      : "bg-gray-50 border-gray-200"
                  }`}
                >
                  <h3
                    className={`text-sm font-medium mb-2 transition-colors duration-300 ${
                      settings.darkMode ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    Selected Parameters:
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedClass && (
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          settings.darkMode
                            ? "bg-blue-900 text-blue-300"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {selectedClass}
                      </span>
                    )}
                    {selectedSection && (
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          settings.darkMode
                            ? "bg-green-900 text-green-300"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {selectedSection}
                      </span>
                    )}
                    {selectedSubject && (
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          settings.darkMode
                            ? "bg-purple-900 text-purple-300"
                            : "bg-purple-100 text-purple-700"
                        }`}
                      >
                        {selectedSubject}
                      </span>
                    )}
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        settings.darkMode
                          ? "bg-orange-900 text-orange-300"
                          : "bg-orange-100 text-orange-700"
                      }`}
                    >
                      {timerOptions.find(
                        (option) => option.value === selectedTimer
                      )?.label || `${selectedTimer} min`}{" "}
                      timer
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* QR Code Display Section */}
            {qrCodeData && (
              <div
                className={`mt-8 rounded-xl shadow-lg p-8 transition-all duration-300 ${
                  settings.darkMode
                    ? "bg-gray-800/50 text-white border border-gray-700"
                    : "bg-white/50 text-gray-800 border border-gray-200"
                } backdrop-blur-sm`}
              >
                {/* Header with Cancel Button */}
                <div className="flex justify-between items-center mb-6">
                  <h2
                    className={`text-2xl font-bold transition-colors duration-300 ${
                      settings.darkMode ? "text-white" : "text-gray-800"
                    }`}
                  >
                    {isExpired ? "Attendance Results" : "Generated QR Code"}
                  </h2>
                  <button
                    onClick={handleCancelQR}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                      settings.darkMode
                        ? "bg-red-900/30 text-red-400 hover:bg-red-900/50 border border-red-800"
                        : "bg-red-50 text-red-600 hover:bg-red-100 border border-red-200"
                    }`}
                    title="Cancel and create new QR code"
                  >
                    <X className="h-4 w-4" />
                    <span>Cancel</span>
                  </button>
                </div>

                {!isExpired ? (
                  /* QR Code Section */
                  <div className="text-center">
                    {/* Timer Display */}
                    <div
                      className={`mb-6 p-4 rounded-lg border ${
                        settings.darkMode
                          ? "bg-gray-700/50 border-gray-600"
                          : "bg-gray-50 border-gray-200"
                      }`}
                    >
                      <div
                        className={`text-3xl font-bold mb-2 ${
                          timeRemaining <= 30
                            ? "text-red-500"
                            : timeRemaining <= 60
                            ? "text-yellow-500"
                            : "text-green-500"
                        }`}
                      >
                        {formatTime(timeRemaining)}
                      </div>
                      <p
                        className={`text-sm transition-colors duration-300 ${
                          settings.darkMode ? "text-gray-400" : "text-gray-600"
                        }`}
                      >
                        {timerStarted ? "Time remaining" : "Ready to start"}
                      </p>

                      {/* Start Timer Button */}
                      {!timerStarted && (
                        <div className="mt-4">
                          <button
                            onClick={handleStartTimer}
                            className="flex items-center space-x-2 px-6 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                          >
                            <Play className="h-5 w-5" />
                            <span>Start Timer</span>
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col lg:flex-row gap-8 items-center justify-center">
                      {/* QR Code */}
                      <div
                        className={`p-6 rounded-lg shadow-lg ${
                          settings.darkMode ? "bg-gray-800" : "bg-white"
                        }`}
                      >
                        <QRCodeReact
                          value={qrCodeUrl}
                          size={200}
                          level="M"
                          includeMargin={true}
                          bgColor={settings.darkMode ? "#1f2937" : "#ffffff"}
                          fgColor={settings.darkMode ? "#ffffff" : "#000000"}
                        />
                      </div>

                      {/* QR Code Details */}
                      <div className="flex-1 max-w-md">
                        <div className={`space-y-4 text-left`}>
                          <div>
                            <h3
                              className={`font-semibold mb-2 transition-colors duration-300 ${
                                settings.darkMode
                                  ? "text-gray-300"
                                  : "text-gray-700"
                              }`}
                            >
                              Session Details:
                            </h3>
                            <div className="space-y-2">
                              <div
                                className={`flex justify-between text-sm transition-colors duration-300 ${
                                  settings.darkMode
                                    ? "text-gray-400"
                                    : "text-gray-600"
                                }`}
                              >
                                <span>Class:</span>
                                <span className="font-medium">
                                  {qrCodeData.class}
                                </span>
                              </div>
                              <div
                                className={`flex justify-between text-sm transition-colors duration-300 ${
                                  settings.darkMode
                                    ? "text-gray-400"
                                    : "text-gray-600"
                                }`}
                              >
                                <span>Section:</span>
                                <span className="font-medium">
                                  {qrCodeData.section}
                                </span>
                              </div>
                              <div
                                className={`flex justify-between text-sm transition-colors duration-300 ${
                                  settings.darkMode
                                    ? "text-gray-400"
                                    : "text-gray-600"
                                }`}
                              >
                                <span>Subject:</span>
                                <span className="font-medium">
                                  {qrCodeData.subject}
                                </span>
                              </div>
                              <div
                                className={`flex justify-between text-sm transition-colors duration-300 ${
                                  settings.darkMode
                                    ? "text-gray-400"
                                    : "text-gray-600"
                                }`}
                              >
                                <span>Duration:</span>
                                <span className="font-medium">
                                  {
                                    timerOptions.find(
                                      (option) =>
                                        option.value === qrCodeData.timer
                                    )?.label
                                  }
                                </span>
                              </div>
                              <div
                                className={`flex justify-between text-sm transition-colors duration-300 ${
                                  settings.darkMode
                                    ? "text-gray-400"
                                    : "text-gray-600"
                                }`}
                              >
                                <span>Session ID:</span>
                                <span className="font-mono font-medium">
                                  {qrCodeData.sessionId}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Instructions */}
                          <div
                            className={`p-3 rounded border transition-all duration-300 ${
                              settings.darkMode
                                ? "bg-blue-900/20 border-blue-800 text-blue-300"
                                : "bg-blue-50 border-blue-200 text-blue-700"
                            }`}
                          >
                            <p className="text-sm">
                              <strong>Instructions:</strong> Students can scan
                              this QR code to mark their attendance. The QR code
                              will be valid for{" "}
                              {
                                timerOptions.find(
                                  (option) => option.value === qrCodeData.timer
                                )?.label
                              }
                              .
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : isLoading ? (
                  /* Logo Loading Animation Section */
                  <div className="text-center py-16">
                    <LogoLoader
                      size="lg"
                      animation="infinity"
                      text="Processing Results..."
                      className="mb-8"
                      staticLogo={true}
                    />

                    {/* Additional loading info */}
                    <div
                      className={`max-w-md mx-auto p-4 rounded-lg border transition-all duration-300 ${
                        settings.darkMode
                          ? "bg-gray-700/30 border-gray-600 text-gray-300"
                          : "bg-blue-50/50 border-blue-200 text-blue-700"
                      }`}
                    >
                      <p className="text-sm font-medium mb-1">
                        📊 Collecting Responses
                      </p>
                      <p className="text-sm opacity-80">
                        Gathering attendance data from all students...
                      </p>
                    </div>
                  </div>
                ) : (
                  /* Attendance Table Section */
                  <div>
                    {/* Session Info */}
                    <div
                      className={`mb-6 p-4 rounded-lg border ${
                        settings.darkMode
                          ? "bg-gray-700/50 border-gray-600"
                          : "bg-gray-50 border-gray-200"
                      }`}
                    >
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span
                            className={`block font-medium ${
                              settings.darkMode
                                ? "text-gray-300"
                                : "text-gray-700"
                            }`}
                          >
                            Class:
                          </span>
                          <span>{qrCodeData.class}</span>
                        </div>
                        <div>
                          <span
                            className={`block font-medium ${
                              settings.darkMode
                                ? "text-gray-300"
                                : "text-gray-700"
                            }`}
                          >
                            Section:
                          </span>
                          <span>{qrCodeData.section}</span>
                        </div>
                        <div>
                          <span
                            className={`block font-medium ${
                              settings.darkMode
                                ? "text-gray-300"
                                : "text-gray-700"
                            }`}
                          >
                            Subject:
                          </span>
                          <span>{qrCodeData.subject}</span>
                        </div>
                        <div>
                          <span
                            className={`block font-medium ${
                              settings.darkMode
                                ? "text-gray-300"
                                : "text-gray-700"
                            }`}
                          >
                            Students Present:
                          </span>
                          <span className="font-bold text-green-600">
                            {attendanceList.length}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Attendance Table */}
                    <div
                      className={`rounded-lg border overflow-hidden ${
                        settings.darkMode
                          ? "border-gray-600"
                          : "border-gray-200"
                      }`}
                    >
                      <div
                        className={`px-6 py-4 border-b ${
                          settings.darkMode
                            ? "bg-gray-700 border-gray-600 text-white"
                            : "bg-gray-50 border-gray-200 text-gray-900"
                        }`}
                      >
                        <h3 className="text-lg font-semibold flex items-center">
                          <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                          Students Marked Present
                        </h3>
                      </div>

                      {attendanceList.length > 0 ? (
                        <div className="overflow-x-auto">
                          <table className="w-full">
                            <thead>
                              <tr
                                className={`${
                                  settings.darkMode
                                    ? "bg-gray-800 text-gray-300"
                                    : "bg-gray-100 text-gray-700"
                                }`}
                              >
                                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                                  S.No.
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                                  Roll No.
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                                  Student Name
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                                  Class/Section
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                                  Subject
                                </th>
                                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                                  Status
                                </th>
                              </tr>
                            </thead>
                            <tbody
                              className={`divide-y ${
                                settings.darkMode
                                  ? "divide-gray-700"
                                  : "divide-gray-200"
                              }`}
                            >
                              {attendanceList.map((student, index) => (
                                <tr
                                  key={student.id}
                                  className={`${
                                    settings.darkMode
                                      ? "bg-gray-800 hover:bg-gray-700"
                                      : "bg-white hover:bg-gray-50"
                                  } transition-colors duration-200`}
                                >
                                  <td
                                    className={`px-6 py-4 whitespace-nowrap text-sm ${
                                      settings.darkMode
                                        ? "text-gray-300"
                                        : "text-gray-900"
                                    }`}
                                  >
                                    {index + 1}
                                  </td>
                                  <td
                                    className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${
                                      settings.darkMode
                                        ? "text-white"
                                        : "text-gray-900"
                                    }`}
                                  >
                                    {student.rollNo}
                                  </td>
                                  <td
                                    className={`px-6 py-4 whitespace-nowrap text-sm ${
                                      settings.darkMode
                                        ? "text-gray-300"
                                        : "text-gray-900"
                                    }`}
                                  >
                                    {student.name}
                                  </td>
                                  <td
                                    className={`px-6 py-4 whitespace-nowrap text-sm ${
                                      settings.darkMode
                                        ? "text-gray-300"
                                        : "text-gray-500"
                                    }`}
                                  >
                                    {qrCodeData.class} / {qrCodeData.section}
                                  </td>
                                  <td
                                    className={`px-6 py-4 whitespace-nowrap text-sm ${
                                      settings.darkMode
                                        ? "text-gray-300"
                                        : "text-gray-500"
                                    }`}
                                  >
                                    {qrCodeData.subject}
                                  </td>
                                  <td className="px-6 py-4 whitespace-nowrap">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                      <CheckCircle className="h-3 w-3 mr-1" />
                                      Present
                                    </span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ) : (
                        <div
                          className={`p-8 text-center ${
                            settings.darkMode
                              ? "text-gray-400"
                              : "text-gray-500"
                          }`}
                        >
                          <CheckCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
                          <p>No students marked attendance yet.</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default LiveAttendance;
