import React, { useState } from "react";
import {
  Home,
  Calendar,
  Settings,
  LogOut,
  GraduationCap,
  Menu,
  ChevronDown,
  ChevronRight,
  Code,
  Database,
  Globe,
} from "lucide-react";
import { useSettings } from "../contexts/SettingsContext";

const Sidebar = ({ isOpen, onClose, onToggle, onPageChange }) => {
  const { settings } = useSettings();
  const [class1Expanded, setClass1Expanded] = useState(false);
  const [class2Expanded, setClass2Expanded] = useState(false);
  const [class3Expanded, setClass3Expanded] = useState(false);

  const menuItems = [
    { icon: Menu, label: "Menu", isToggle: true },
    { icon: Home, label: "Dashboard", active: true },
    { icon: Code, label: "BCA 1", hasDropdown: true },
    { icon: Database, label: "BCA 2", hasDropdown: true },
    { icon: Globe, label: "BCA 3", hasDropdown: true },
    { icon: Calendar, label: "Live Attendance" },
  ];

  const class1Sections = [{ label: "Section A", value: "1A" }];

  const class2Sections = [
    { label: "Section B", value: "2B" },
    { label: "Section C", value: "2C" },
  ];

  const class3Sections = [{ label: "Section A", value: "3A" }];

  const bottomMenuItems = [
    { icon: Settings, label: "Settings" },
    { icon: LogOut, label: "Logout", isLogout: true },
  ];

  return (
    <>
      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 z-40 h-screen shadow-lg transform transition-all duration-500 ease-in-out flex flex-col ${
          settings.darkMode ? "bg-gray-800" : "bg-white"
        } ${isOpen ? "w-56" : "w-14"}`}
      >
        {/* Header spacer to account for main header */}
        <div className="h-16 flex-shrink-0"></div>

        <nav className="flex-1 flex flex-col overflow-hidden pb-4">
          {/* Top menu items */}
          <div className="flex-1 overflow-y-auto mt-4">
            {menuItems.map((item, index) => (
              <div key={index}>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    if (item.isToggle) {
                      onToggle();
                    } else if (item.label === "Dashboard") {
                      onPageChange("dashboard");
                    } else if (item.label === "BCA 1") {
                      setClass1Expanded(!class1Expanded);
                    } else if (item.label === "BCA 2") {
                      setClass2Expanded(!class2Expanded);
                    } else if (item.label === "BCA 3") {
                      setClass3Expanded(!class3Expanded);
                    } else if (item.label === "Live Attendance") {
                      onPageChange("liveAttendance");
                    }
                  }}
                  className={`flex items-center px-3 py-3 text-sm font-medium transition-all duration-500 ease-in-out cursor-pointer ${
                    settings.darkMode
                      ? "text-gray-300 hover:text-white hover:bg-gray-700"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                  } ${!isOpen && "justify-center"}`}
                >
                  <item.icon
                    className={`h-5 w-5 transition-colors duration-500 ${
                      // Color icons based on their type
                      item.label === "Menu"
                        ? settings.darkMode
                          ? "text-gray-400 hover:text-gray-200"
                          : "text-gray-400 hover:text-gray-600"
                        : item.label === "Dashboard"
                        ? "text-blue-500 hover:text-blue-600"
                        : item.label === "BCA 1"
                        ? "text-green-500 hover:text-green-600"
                        : item.label === "BCA 2"
                        ? "text-purple-500 hover:text-purple-600"
                        : item.label === "BCA 3"
                        ? "text-orange-500 hover:text-orange-600"
                        : item.label === "Live Attendance"
                        ? "text-red-500 hover:text-red-600"
                        : settings.darkMode
                        ? "text-gray-400 hover:text-gray-200"
                        : "text-gray-400 hover:text-gray-600"
                    } ${isOpen && "mr-3"}`}
                  />
                  {isOpen && (
                    <span className="truncate transition-opacity duration-500 flex-1">
                      {item.label}
                    </span>
                  )}
                  {isOpen && item.hasDropdown && (
                    <div className="ml-auto">
                      {(item.label === "BCA 1" && class1Expanded) ||
                      (item.label === "BCA 2" && class2Expanded) ||
                      (item.label === "BCA 3" && class3Expanded) ? (
                        <ChevronDown className="h-4 w-4" />
                      ) : (
                        <ChevronRight className="h-4 w-4" />
                      )}
                    </div>
                  )}
                </a>

                {/* BCA 1 Dropdown */}
                {item.label === "BCA 1" && class1Expanded && isOpen && (
                  <div
                    className={`ml-8 transition-all duration-300 ${
                      settings.darkMode ? "bg-gray-700" : "bg-gray-50"
                    }`}
                  >
                    {class1Sections.map((section, sectionIndex) => (
                      <a
                        key={sectionIndex}
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          if (section.value === "1A") {
                            onPageChange("class1SectionA");
                          }
                          console.log(`Selected: BCA 1 ${section.label}`);
                        }}
                        className={`flex items-center px-4 py-2 text-sm transition-all duration-300 cursor-pointer ${
                          settings.darkMode
                            ? "text-gray-400 hover:text-white hover:bg-gray-600"
                            : "text-gray-500 hover:text-gray-800 hover:bg-gray-100"
                        }`}
                      >
                        <div
                          className={`w-2 h-2 rounded-full mr-3 ${
                            settings.darkMode ? "bg-gray-500" : "bg-gray-400"
                          }`}
                        ></div>
                        {section.label}
                      </a>
                    ))}
                  </div>
                )}

                {/* BCA 2 Dropdown */}
                {item.label === "BCA 2" && class2Expanded && isOpen && (
                  <div
                    className={`ml-8 transition-all duration-300 ${
                      settings.darkMode ? "bg-gray-700" : "bg-gray-50"
                    }`}
                  >
                    {class2Sections.map((section, sectionIndex) => (
                      <a
                        key={sectionIndex}
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          console.log(`Selected: BCA 2 ${section.label}`);
                        }}
                        className={`flex items-center px-4 py-2 text-sm transition-all duration-300 cursor-pointer ${
                          settings.darkMode
                            ? "text-gray-400 hover:text-white hover:bg-gray-600"
                            : "text-gray-500 hover:text-gray-800 hover:bg-gray-100"
                        }`}
                      >
                        <div
                          className={`w-2 h-2 rounded-full mr-3 ${
                            settings.darkMode ? "bg-gray-500" : "bg-gray-400"
                          }`}
                        ></div>
                        {section.label}
                      </a>
                    ))}
                  </div>
                )}

                {/* BCA 3 Dropdown */}
                {item.label === "BCA 3" && class3Expanded && isOpen && (
                  <div
                    className={`ml-8 transition-all duration-300 ${
                      settings.darkMode ? "bg-gray-700" : "bg-gray-50"
                    }`}
                  >
                    {class3Sections.map((section, sectionIndex) => (
                      <a
                        key={sectionIndex}
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          console.log(`Selected: BCA 3 ${section.label}`);
                        }}
                        className={`flex items-center px-4 py-2 text-sm transition-all duration-300 cursor-pointer ${
                          settings.darkMode
                            ? "text-gray-400 hover:text-white hover:bg-gray-600"
                            : "text-gray-500 hover:text-gray-800 hover:bg-gray-100"
                        }`}
                      >
                        <div
                          className={`w-2 h-2 rounded-full mr-3 ${
                            settings.darkMode ? "bg-gray-500" : "bg-gray-400"
                          }`}
                        ></div>
                        {section.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Bottom menu items (Settings and Logout) */}
          <div
            className={`border-t pt-4 pb-4 ${
              settings.darkMode ? "border-gray-700" : "border-gray-200"
            }`}
          >
            {bottomMenuItems.map((item, index) => (
              <a
                key={index}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  if (item.label === "Settings") {
                    onPageChange("settings");
                  }
                }}
                className={`flex items-center px-3 py-3 text-sm font-medium transition-all duration-500 ease-in-out cursor-pointer ${
                  item.isLogout
                    ? settings.darkMode
                      ? "text-red-400 hover:text-red-300 hover:bg-gray-700"
                      : "text-red-600 hover:text-red-700 hover:bg-red-50"
                    : settings.darkMode
                    ? "text-gray-300 hover:text-white hover:bg-gray-700"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                } ${!isOpen && "justify-center"}`}
              >
                <item.icon
                  className={`h-5 w-5 transition-colors duration-500 ${
                    item.isLogout
                      ? settings.darkMode
                        ? "text-red-400 hover:text-red-300"
                        : "text-red-500 hover:text-red-600"
                      : settings.darkMode
                      ? "text-gray-400 hover:text-gray-200"
                      : "text-gray-400 hover:text-gray-600"
                  } ${isOpen && "mr-3"}`}
                />
                {isOpen && (
                  <span className="truncate transition-opacity duration-500">
                    {item.label}
                  </span>
                )}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </>
  );
};

export default Sidebar;
