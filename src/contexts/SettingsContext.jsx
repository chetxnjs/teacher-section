import React, { createContext, useContext, useState } from 'react';

const defaultSettings = {
  firstName: 'Prof',
  lastName: 'Sharma',
  email: 'prof.sharma@college.edu',
  phone: '+91 98765 43210',
  darkMode: false,
  colorScheme: 'blue',
  fontSize: 'medium',
  emailNotifications: true,
  pushNotifications: true,
  attendanceAlerts: true,
  gradeUpdates: false,
  systemUpdates: true,
  profileVisibility: 'public',
  showEmail: false,
  showPhone: false,
  dataCollection: true,
  attendanceThreshold: 75,
  autoMarkAbsentAfter: 10,
  weeklyReports: 'friday'
};

const SettingsContext = createContext(undefined);

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState(defaultSettings);

  const updateSettings = (newSettings) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const getFullName = () => {
    return `${settings.firstName} ${settings.lastName}`;
  };

  const getThemeClasses = () => {
    const baseClasses = settings.darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900';
    return baseClasses;
  };

  const getFontSizeClass = () => {
    switch (settings.fontSize) {
      case 'small':
        return 'text-sm';
      case 'large':
        return 'text-lg';
      default:
        return 'text-base';
    }
  };

  const value = {
    settings,
    updateSettings,
    getFullName,
    getThemeClasses,
    getFontSizeClass
  };

  return (
    <SettingsContext.Provider value={value}>
      <div className={`${getThemeClasses()} ${getFontSizeClass()} min-h-screen transition-all duration-300`}>
        {children}
      </div>
    </SettingsContext.Provider>
  );
};

export default SettingsContext;