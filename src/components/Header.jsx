import React, { useState } from "react";
import { GraduationCap, User } from "lucide-react";
import { useSettings } from "../contexts/SettingsContext";

const Header = ({ onNameClick }) => {
  const { settings, getFullName } = useSettings();
  const [logoError, setLogoError] = useState(false);
  
  return (
    <header className={`w-full sticky top-0 z-50 shadow-sm border-b transition-all duration-300 px-6 py-4 flex-shrink-0 ${
      settings.darkMode 
        ? 'bg-gray-800 border-gray-700' 
        : 'bg-white border-gray-200'
    }`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {!logoError ? (
            <img 
              src="/app-logo.png" 
              alt="Trackmate Logo" 
              className="h-8 w-8 object-contain"
              onError={() => setLogoError(true)}
            />
          ) : (
            <GraduationCap className="h-8 w-8 text-blue-600" />
          )}
          <h1 className={`text-2xl font-bold transition-colors duration-300 ${
            settings.darkMode ? 'text-white' : 'text-gray-800'
          }`}>
            Trackmate
          </h1>
        </div>
        <div className="flex items-center space-x-3">
          {/* Profile Section */}
          <div className="flex items-center space-x-3">
            <div className="text-right">
              <div 
                className={`text-sm font-medium cursor-pointer transition-colors duration-300 hover:text-blue-600 ${
                  settings.darkMode ? 'text-gray-200 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'
                }`}
                onClick={onNameClick}
              >
                {getFullName()}
              </div>
              <div className={`text-xs transition-colors duration-300 ${
                settings.darkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>
                ID: TCH001
              </div>
            </div>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 ${
              settings.darkMode ? 'bg-blue-900' : 'bg-blue-100'
            }`}>
              <User className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
