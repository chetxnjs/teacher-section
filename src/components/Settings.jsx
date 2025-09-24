import React, { useState, useEffect } from 'react';
import { useSettings } from '../contexts/SettingsContext';
import { exportAttendancePDF, exportAttendanceExcel } from '../utils/exportUtils';
import {
  User,
  Shield,
  Bell,
  Globe,
  Calendar,
  BookOpen,
  Eye,
  Download,
  Trash2,
  Mail,
  Phone,
  Lock,
  Camera,
  Palette,
  Clock,
  FileText,
  Database,
  ArrowLeft
} from 'lucide-react';

const Settings = ({ onBack, initialTab = 'account' }) => {
  const { settings, updateSettings } = useSettings();
  const [activeTab, setActiveTab] = useState(initialTab);
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportSubject, setExportSubject] = useState('all');
  const [showAddClassModal, setShowAddClassModal] = useState(false);
  const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false);
  const [forgotPasswordStep, setForgotPasswordStep] = useState(1); // 1: phone, 2: otp, 3: new password
  const [forgotPasswordData, setForgotPasswordData] = useState({
    phoneNumber: '',
    otp: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [classes, setClasses] = useState([
    {
      id: 'CS-1',
      name: 'Computer Science 101',
      students: 145,
      room: 'Room 101',
      schedule: 'Monday, Wednesday, Friday - 9:00 AM - 10:00 AM'
    },
    {
      id: 'CS-2',
      name: 'Data Structures',
      students: 138,
      room: 'Lab 203',
      schedule: 'Tuesday, Thursday - 10:15 AM - 11:15 AM'
    },
    {
      id: 'CS-3',
      name: 'Advanced Programming',
      students: 152,
      room: 'Room 105',
      schedule: 'Monday, Wednesday - 11:30 AM - 12:30 PM'
    }
  ]);
  const [newClass, setNewClass] = useState({
    id: '',
    name: '',
    students: 0,
    room: '',
    schedule: ''
  });

  // Local state for form inputs
  const [formData, setFormData] = useState({
    firstName: settings.firstName,
    lastName: settings.lastName,
    email: settings.email,
    phone: settings.phone
  });

  // Local state for attendance threshold
  const [attendanceThreshold, setAttendanceThreshold] = useState(settings.attendanceThreshold || 75);

  // Update local form data when settings change
  useEffect(() => {
    setFormData({
      firstName: settings.firstName,
      lastName: settings.lastName,
      email: settings.email,
      phone: settings.phone
    });
    setAttendanceThreshold(settings.attendanceThreshold || 75);
  }, [settings]);

  // Update active tab when initialTab changes
  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const handleFormDataChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveProfile = () => {
    updateSettings(formData);
    alert('Profile updated successfully!');
  };

  const handleAttendanceThresholdChange = (value) => {
    setAttendanceThreshold(value);
    updateSettings({ attendanceThreshold: value });
  };

  const tabs = [
    { id: 'account', label: 'Account', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'classes', label: 'Class Management', icon: BookOpen },
    { id: 'attendance', label: 'Attendance Settings', icon: Calendar },
    { id: 'data', label: 'Data & Storage', icon: Database },
    { id: 'support', label: 'Help & Support', icon: FileText }
  ];

  const handleNotificationChange = (key) => {
    const newValue = !settings[key];
    updateSettings({ [key]: newValue });
  };

  const handlePrivacyChange = (key, value) => {
    updateSettings({ [key]: value });
  };

  const handleThemeChange = (key, value) => {
    updateSettings({ [key]: value });
  };

  const handleExportData = (format) => {
    try {
      if (exportSubject === 'all') {
        if (format === 'pdf') {
          exportAttendancePDF();
        } else {
          exportAttendanceExcel();
        }
      } else {
        if (format === 'pdf') {
          exportAttendancePDF(exportSubject);
        } else {
          exportAttendanceExcel(exportSubject);
        }
      }
      setShowExportModal(false);
      alert(`Attendance data exported successfully as ${format.toUpperCase()}!`);
    } catch (error) {
      console.error('Export error:', error);
      alert('Failed to export data. Please try again.');
    }
  };

  const ExportModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className={`rounded-lg p-6 w-96 transition-all duration-300 ${
        settings.darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
      }`}>
        <h3 className={`text-lg font-semibold mb-4 transition-colors duration-300 ${
          settings.darkMode ? 'text-white' : 'text-gray-900'
        }`}>
          Export Attendance Data
        </h3>
        
        <div className="mb-4">
          <label className={`block text-sm font-medium mb-2 transition-colors duration-300 ${
            settings.darkMode ? 'text-gray-300' : 'text-gray-700'
          }`}>
            Select Subject:
          </label>
          <select
            value={exportSubject}
            onChange={(e) => setExportSubject(e.target.value)}
            className={`w-full p-2 border rounded-lg transition-all duration-300 ${
              settings.darkMode 
                ? 'bg-gray-700 border-gray-600 text-white focus:border-blue-500'
                : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
            }`}
          >
            <option value="all">All Subjects</option>
            <option value="CS-1">CS-1 (Computer Science 101)</option>
            <option value="CS-2">CS-2 (Data Structures)</option>
            <option value="CS-3">CS-3 (Advanced Programming)</option>
          </select>
        </div>
        
        <div className="mb-6">
          <p className={`text-sm transition-colors duration-300 ${
            settings.darkMode ? 'text-gray-400' : 'text-gray-600'
          }`}>
            Export will include: Student names, classes, subjects, attendance percentages, and contact numbers.
          </p>
        </div>
        
        <div className="flex space-x-3">
          <button
            onClick={() => handleExportData('pdf')}
            className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors duration-300 flex items-center justify-center space-x-2"
          >
            <FileText className="h-4 w-4" />
            <span>Export PDF</span>
          </button>
          <button
            onClick={() => handleExportData('excel')}
            className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors duration-300 flex items-center justify-center space-x-2"
          >
            <Download className="h-4 w-4" />
            <span>Export Excel</span>
          </button>
        </div>
        
        <div className="flex justify-end mt-4">
          <button
            onClick={() => setShowExportModal(false)}
            className={`px-4 py-2 rounded-lg transition-all duration-300 ${
              settings.darkMode 
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );

  const handleAddClass = () => {
    if (!newClass.id || !newClass.name || !newClass.room || !newClass.schedule) {
      alert('Please fill in all fields');
      return;
    }
    
    // Check if class ID already exists
    if (classes.find(cls => cls.id === newClass.id)) {
      alert('Class ID already exists. Please use a different ID.');
      return;
    }
    
    setClasses(prev => [...prev, { ...newClass }]);
    setNewClass({ id: '', name: '', students: 0, room: '', schedule: '' });
    setShowAddClassModal(false);
    alert('Class added successfully!');
  };

  const handleSendOTP = () => {
    if (!forgotPasswordData.phoneNumber) {
      alert('Please enter your phone number');
      return;
    }
    // Simulate OTP sending
    alert('OTP sent to your phone number!');
    setForgotPasswordStep(2);
  };

  const handleVerifyOTP = () => {
    if (!forgotPasswordData.otp) {
      alert('Please enter the OTP');
      return;
    }
    // Simulate OTP verification
    if (forgotPasswordData.otp === '123456') {
      setForgotPasswordStep(3);
    } else {
      alert('Invalid OTP. Please try again.');
    }
  };

  const handleResetPassword = () => {
    if (!forgotPasswordData.newPassword || !forgotPasswordData.confirmPassword) {
      alert('Please fill in all fields');
      return;
    }
    if (forgotPasswordData.newPassword !== forgotPasswordData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    // Simulate password reset
    alert('Password reset successfully!');
    setShowForgotPasswordModal(false);
    setForgotPasswordStep(1);
    setForgotPasswordData({ phoneNumber: '', otp: '', newPassword: '', confirmPassword: '' });
  };

  const handleCloseForgotPassword = () => {
    setShowForgotPasswordModal(false);
    setForgotPasswordStep(1);
    setForgotPasswordData({ phoneNumber: '', otp: '', newPassword: '', confirmPassword: '' });
  };
  
  const handleDeleteClass = (classId) => {
    if (window.confirm('Are you sure you want to delete this class? This action cannot be undone.')) {
      setClasses(prev => prev.filter(cls => cls.id !== classId));
      alert('Class deleted successfully!');
    }
  };
  
  const AddClassModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className={`rounded-lg p-6 w-96 max-h-96 overflow-y-auto transition-all duration-300 ${
        settings.darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
      }`}>
        <h3 className={`text-lg font-semibold mb-4 transition-colors duration-300 ${
          settings.darkMode ? 'text-white' : 'text-gray-900'
        }`}>
          Add New Class
        </h3>
        
        <div className="space-y-4">
          <div>
            <label className={`block text-sm font-medium mb-1 transition-colors duration-300 ${
              settings.darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Class ID (e.g., CS-4, MATH-1)
            </label>
            <input
              type="text"
              value={newClass.id}
              onChange={(e) => setNewClass(prev => ({ ...prev, id: e.target.value.toUpperCase() }))}
              placeholder="CS-4"
              className={`w-full p-2 border rounded-lg transition-all duration-300 ${
                settings.darkMode 
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500'
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500'
              }`}
            />
          </div>
          
          <div>
            <label className={`block text-sm font-medium mb-1 transition-colors duration-300 ${
              settings.darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Class Name
            </label>
            <input
              type="text"
              value={newClass.name}
              onChange={(e) => setNewClass(prev => ({ ...prev, name: e.target.value }))}
              placeholder="e.g., Object Oriented Programming"
              className={`w-full p-2 border rounded-lg transition-all duration-300 ${
                settings.darkMode 
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500'
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500'
              }`}
            />
          </div>
          
          <div>
            <label className={`block text-sm font-medium mb-1 transition-colors duration-300 ${
              settings.darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Number of Students
            </label>
            <input
              type="number"
              value={newClass.students || ''}
              onChange={(e) => setNewClass(prev => ({ ...prev, students: parseInt(e.target.value) || 0 }))}
              placeholder="0"
              min="0"
              className={`w-full p-2 border rounded-lg transition-all duration-300 ${
                settings.darkMode 
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500'
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500'
              }`}
            />
          </div>
          
          <div>
            <label className={`block text-sm font-medium mb-1 transition-colors duration-300 ${
              settings.darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Room/Location
            </label>
            <input
              type="text"
              value={newClass.room}
              onChange={(e) => setNewClass(prev => ({ ...prev, room: e.target.value }))}
              placeholder="e.g., Room 205, Lab 301"
              className={`w-full p-2 border rounded-lg transition-all duration-300 ${
                settings.darkMode 
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500'
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500'
              }`}
            />
          </div>
          
          <div>
            <label className={`block text-sm font-medium mb-1 transition-colors duration-300 ${
              settings.darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Schedule
            </label>
            <input
              type="text"
              value={newClass.schedule}
              onChange={(e) => setNewClass(prev => ({ ...prev, schedule: e.target.value }))}
              placeholder="e.g., Monday, Wednesday - 2:00 PM - 3:00 PM"
              className={`w-full p-2 border rounded-lg transition-all duration-300 ${
                settings.darkMode 
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500'
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500'
              }`}
            />
          </div>
        </div>
        
        <div className="flex space-x-3 mt-6">
          <button
            onClick={handleAddClass}
            className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300"
          >
            Add Class
          </button>
          <button
            onClick={() => {
              setShowAddClassModal(false);
              setNewClass({ id: '', name: '', students: 0, room: '', schedule: '' });
            }}
            className={`flex-1 px-4 py-2 rounded-lg transition-all duration-300 ${
              settings.darkMode 
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );

  const ForgotPasswordModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className={`rounded-lg p-6 w-96 transition-all duration-300 ${
        settings.darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
      }`}>
        <h3 className={`text-lg font-semibold mb-4 transition-colors duration-300 ${
          settings.darkMode ? 'text-white' : 'text-gray-900'
        }`}>
          Reset Password
        </h3>
        
        {forgotPasswordStep === 1 && (
          <div className="space-y-4">
            <p className={`text-sm transition-colors duration-300 ${
              settings.darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Enter your phone number to receive an OTP for password reset.
            </p>
            <div>
              <label className={`block text-sm font-medium mb-1 transition-colors duration-300 ${
                settings.darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Phone Number
              </label>
              <input
                type="tel"
                value={forgotPasswordData.phoneNumber}
                onChange={(e) => setForgotPasswordData(prev => ({ ...prev, phoneNumber: e.target.value }))}
                placeholder="Enter your phone number"
                className={`w-full p-3 border rounded-lg transition-all duration-300 ${
                  settings.darkMode 
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500'
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500'
                }`}
              />
            </div>
            <div className="flex space-x-3">
              <button
                onClick={handleSendOTP}
                className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300"
              >
                Send OTP
              </button>
              <button
                onClick={handleCloseForgotPassword}
                className={`flex-1 px-4 py-2 rounded-lg transition-all duration-300 ${
                  settings.darkMode 
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
        
        {forgotPasswordStep === 2 && (
          <div className="space-y-4">
            <p className={`text-sm transition-colors duration-300 ${
              settings.darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Enter the 6-digit OTP sent to your phone number.
            </p>
            <div>
              <label className={`block text-sm font-medium mb-1 transition-colors duration-300 ${
                settings.darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                OTP Code
              </label>
              <input
                type="text"
                value={forgotPasswordData.otp}
                onChange={(e) => setForgotPasswordData(prev => ({ ...prev, otp: e.target.value }))}
                placeholder="Enter 6-digit OTP"
                maxLength="6"
                className={`w-full p-3 border rounded-lg text-center text-lg tracking-widest transition-all duration-300 ${
                  settings.darkMode 
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500'
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500'
                }`}
              />
            </div>
            <div className="flex space-x-3">
              <button
                onClick={handleVerifyOTP}
                className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300"
              >
                Verify OTP
              </button>
              <button
                onClick={() => setForgotPasswordStep(1)}
                className={`flex-1 px-4 py-2 rounded-lg transition-all duration-300 ${
                  settings.darkMode 
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Back
              </button>
            </div>
          </div>
        )}
        
        {forgotPasswordStep === 3 && (
          <div className="space-y-4">
            <p className={`text-sm transition-colors duration-300 ${
              settings.darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Create your new password.
            </p>
            <div>
              <label className={`block text-sm font-medium mb-1 transition-colors duration-300 ${
                settings.darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                New Password
              </label>
              <input
                type="password"
                value={forgotPasswordData.newPassword}
                onChange={(e) => setForgotPasswordData(prev => ({ ...prev, newPassword: e.target.value }))}
                placeholder="Enter new password"
                className={`w-full p-3 border rounded-lg transition-all duration-300 ${
                  settings.darkMode 
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500'
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500'
                }`}
              />
            </div>
            <div>
              <label className={`block text-sm font-medium mb-1 transition-colors duration-300 ${
                settings.darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Confirm Password
              </label>
              <input
                type="password"
                value={forgotPasswordData.confirmPassword}
                onChange={(e) => setForgotPasswordData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                placeholder="Confirm new password"
                className={`w-full p-3 border rounded-lg transition-all duration-300 ${
                  settings.darkMode 
                    ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500'
                    : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500'
                }`}
              />
            </div>
            <div className="flex space-x-3">
              <button
                onClick={handleResetPassword}
                className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors duration-300"
              >
                Reset Password
              </button>
              <button
                onClick={() => setForgotPasswordStep(2)}
                className={`flex-1 px-4 py-2 rounded-lg transition-all duration-300 ${
                  settings.darkMode 
                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Back
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'account':
        return (
          <div className="space-y-6">
            <div className={`rounded-lg p-6 shadow-sm transition-all duration-300 ${
              settings.darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
            }`}>
              <h3 className={`text-lg font-semibold mb-4 flex items-center transition-colors duration-300 ${
                settings.darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                <User className="mr-2 h-5 w-5 text-blue-600" />
                Profile Information
              </h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <div className={`w-20 h-20 rounded-full flex items-center justify-center transition-colors duration-300 ${
                      settings.darkMode ? 'bg-blue-900' : 'bg-blue-100'
                    }`}>
                      <User className="h-8 w-8 text-blue-600" />
                    </div>
                    <button className="absolute -bottom-1 -right-1 bg-blue-600 p-1.5 rounded-full text-white hover:bg-blue-700 transition-colors duration-300">
                      <Camera className="h-3 w-3" />
                    </button>
                  </div>
                  <div>
                    <h4 className={`font-medium transition-colors duration-300 ${
                      settings.darkMode ? 'text-white' : 'text-gray-900'
                    }`}>{settings.firstName} {settings.lastName}</h4>
                    <p className={`text-sm transition-colors duration-300 ${
                      settings.darkMode ? 'text-gray-400' : 'text-gray-500'
                    }`}>Computer Science Department</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-sm font-medium mb-1 transition-colors duration-300 ${
                      settings.darkMode ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      First Name
                    </label>
                    <input 
                      type="text" 
                      className={`w-full p-2 border rounded-lg transition-colors duration-300 ${
                        settings.darkMode 
                          ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500' 
                          : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                      }`}
                      value={formData.firstName}
                      onChange={(e) => handleFormDataChange('firstName', e.target.value)} 
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-1 transition-colors duration-300 ${
                      settings.darkMode ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      Last Name
                    </label>
                    <input 
                      type="text" 
                      className={`w-full p-2 border rounded-lg transition-colors duration-300 ${
                        settings.darkMode 
                          ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500' 
                          : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                      }`}
                      value={formData.lastName}
                      onChange={(e) => handleFormDataChange('lastName', e.target.value)} 
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-1 transition-colors duration-300 ${
                      settings.darkMode ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      Email
                    </label>
                    <input 
                      type="email" 
                      className={`w-full p-2 border rounded-lg transition-colors duration-300 ${
                        settings.darkMode 
                          ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500' 
                          : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                      }`}
                      value={formData.email}
                      onChange={(e) => handleFormDataChange('email', e.target.value)} 
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium mb-1 transition-colors duration-300 ${
                      settings.darkMode ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      Phone
                    </label>
                    <input 
                      type="tel" 
                      className={`w-full p-2 border rounded-lg transition-colors duration-300 ${
                        settings.darkMode 
                          ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500' 
                          : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                      }`}
                      value={formData.phone}
                      onChange={(e) => handleFormDataChange('phone', e.target.value)} 
                    />
                  </div>
                </div>
                <button 
                  onClick={handleSaveProfile}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300"
                >
                  Save Changes
                </button>
              </div>
            </div>

            <div className={`rounded-lg p-6 shadow-sm transition-all duration-300 ${
              settings.darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
            }`}>
              <h3 className={`text-lg font-semibold mb-4 flex items-center transition-colors duration-300 ${
                settings.darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                <Lock className="mr-2 h-5 w-5 text-red-600" />
                Change Password
              </h3>
              <div className="space-y-4">
                <div>
                  <input 
                    type="password" 
                    placeholder="Current Password"
                    className={`w-full p-3 border rounded-lg transition-all duration-300 ${
                      settings.darkMode 
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500' 
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500'
                    }`}
                  />
                </div>
                <div>
                  <input 
                    type="password" 
                    placeholder="New Password"
                    className={`w-full p-3 border rounded-lg transition-all duration-300 ${
                      settings.darkMode 
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500' 
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500'
                    }`}
                  />
                </div>
                <div>
                  <input 
                    type="password" 
                    placeholder="Confirm Password"
                    className={`w-full p-3 border rounded-lg transition-all duration-300 ${
                      settings.darkMode 
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-blue-500' 
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-blue-500'
                    }`}
                  />
                </div>
                <div className="flex justify-between items-center">
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300">
                    Update Password
                  </button>
                  <button 
                    onClick={() => setShowForgotPasswordModal(true)}
                    className={`text-sm transition-colors duration-300 ${
                      settings.darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
                    }`}
                  >
                    Forgot Password?
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'notifications':
        return (
          <div className={`rounded-lg p-6 shadow-sm transition-all duration-300 ${
            settings.darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
          }`}>
            <h3 className={`text-lg font-semibold mb-4 flex items-center transition-colors duration-300 ${
              settings.darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              <Bell className="mr-2 h-5 w-5 text-yellow-600" />
              Notification Preferences
            </h3>
          </div>
        );

      case 'appearance':
        return (
          <div className={`rounded-lg p-6 shadow-sm transition-all duration-300 ${
            settings.darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
          }`}>
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <Palette className="mr-2 h-5 w-5 text-indigo-600" />
              Appearance Settings
            </h3>
            <div className="space-y-6">
              <div>
                <label className={`block font-medium mb-3 transition-colors duration-300 ${
                  settings.darkMode ? 'text-gray-200' : 'text-gray-900'
                }`}>
                  Theme
                </label>
                <div className={`flex items-center justify-between p-3 border rounded-lg transition-all duration-300 ${
                  settings.darkMode ? 'border-gray-600' : 'border-gray-300'
                }`}>
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded shadow-sm ${
                      settings.darkMode ? 'bg-gray-800' : 'bg-white border'
                    }`}></div>
                    <span className={`transition-colors duration-300 ${
                      settings.darkMode ? 'text-gray-200' : 'text-gray-900'
                    }`}>
                      {settings.darkMode ? 'Dark Mode' : 'Light Mode'}
                    </span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.darkMode}
                      onChange={(e) => handleThemeChange('darkMode', e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>

              <div>
                <label className={`block font-medium mb-3 transition-colors duration-300 ${
                  settings.darkMode ? 'text-gray-200' : 'text-gray-900'
                }`}>
                  Font Size
                </label>
                <select
                  value={settings.fontSize}
                  onChange={(e) => handleThemeChange('fontSize', e.target.value)}
                  className={`p-2 border rounded-lg transition-all duration-300 ${
                    settings.darkMode 
                      ? 'bg-gray-700 border-gray-600 text-white focus:border-blue-500'
                      : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                  }`}
                >
                  <option value="small">Small</option>
                  <option value="medium">Medium</option>
                  <option value="large">Large</option>
                </select>
              </div>
            </div>
          </div>
        );

      case 'classes':
        return (
          <div className="space-y-6">
            <div className={`rounded-lg p-6 shadow-sm transition-all duration-300 ${
              settings.darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
            }`}>
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <BookOpen className="mr-2 h-5 w-5 text-green-600" />
                Class Management
              </h3>
              <div className="space-y-4">
                {classes.map((classItem, index) => (
                  <div key={classItem.id} className={`border rounded-lg p-4 transition-all duration-300 ${
                    settings.darkMode ? 'border-gray-600 bg-gray-700' : 'border-gray-300 bg-gray-50'
                  }`}>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className={`font-medium transition-colors duration-300 ${
                          settings.darkMode ? 'text-white' : 'text-gray-900'
                        }`}>
                          {classItem.id} ({classItem.name})
                        </h4>
                        <p className={`text-sm transition-colors duration-300 ${
                          settings.darkMode ? 'text-gray-400' : 'text-gray-500'
                        }`}>
                          {classItem.students} students • {classItem.room}
                        </p>
                      </div>
                      <div className="flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-700 text-sm transition-colors duration-300">
                          Edit
                        </button>
                        <button 
                          onClick={() => handleDeleteClass(classItem.id)}
                          className="text-red-600 hover:text-red-700 text-sm transition-colors duration-300"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                    <div className={`text-sm transition-colors duration-300 ${
                      settings.darkMode ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      <p>{classItem.schedule}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => setShowAddClassModal(true)}
                className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300 flex items-center space-x-2"
              >
                <BookOpen className="h-4 w-4" />
                <span>Add New Class</span>
              </button>
            </div>
          </div>
        );

      case 'attendance':
        return (
          <div className={`rounded-lg p-6 shadow-sm transition-all duration-300 ${
            settings.darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
          }`}>
            <h3 className={`text-lg font-semibold mb-4 flex items-center transition-colors duration-300 ${
              settings.darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              <Calendar className="mr-2 h-5 w-5 text-orange-600" />
              Attendance Settings
            </h3>
            <div className="space-y-4">
              <div className={`p-3 border rounded-lg transition-all duration-300 ${
                settings.darkMode ? 'border-gray-600' : 'border-gray-300'
              }`}>
                <label className={`block font-medium mb-2 transition-colors duration-300 ${
                  settings.darkMode ? 'text-gray-200' : 'text-gray-900'
                }`}>Attendance Threshold</label>
                <p className={`text-sm mb-3 transition-colors duration-300 ${
                  settings.darkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>Minimum attendance percentage required for students to sit in exams</p>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="50"
                    max="95"
                    value={attendanceThreshold}
                    onChange={(e) => handleAttendanceThresholdChange(parseInt(e.target.value))}
                    className={`w-full h-2 rounded-lg appearance-none cursor-pointer transition-all duration-300 ${
                      settings.darkMode 
                        ? 'bg-gray-600 slider-thumb-gray' 
                        : 'bg-gray-200 slider-thumb-blue'
                    }`}
                    style={{
                      background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${(attendanceThreshold - 50) / 45 * 100}%, ${settings.darkMode ? '#4b5563' : '#e5e7eb'} ${(attendanceThreshold - 50) / 45 * 100}%, ${settings.darkMode ? '#4b5563' : '#e5e7eb'} 100%)`
                    }}
                  />
                  <div className="flex justify-between items-center">
                    <span className={`text-sm transition-colors duration-300 ${
                      settings.darkMode ? 'text-gray-400' : 'text-gray-500'
                    }`}>50%</span>
                    <div className={`px-3 py-1 rounded-lg font-medium transition-colors duration-300 ${
                      settings.darkMode ? 'bg-blue-900 text-blue-300' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {attendanceThreshold}%
                    </div>
                    <span className={`text-sm transition-colors duration-300 ${
                      settings.darkMode ? 'text-gray-400' : 'text-gray-500'
                    }`}>95%</span>
                  </div>
                  <p className={`text-xs mt-2 transition-colors duration-300 ${
                    settings.darkMode ? 'text-gray-500' : 'text-gray-400'
                  }`}>
                    Students with less than {attendanceThreshold}% attendance will not be eligible for exams
                  </p>
                </div>
              </div>
              <div className={`p-3 border rounded-lg transition-all duration-300 ${
                settings.darkMode ? 'border-gray-600' : 'border-gray-300'
              }`}>
                <label className={`block font-medium mb-2 transition-colors duration-300 ${
                  settings.darkMode ? 'text-gray-200' : 'text-gray-900'
                }`}>Auto-mark Absent After</label>
                <select className={`w-full p-2 border rounded transition-all duration-300 ${
                  settings.darkMode 
                    ? 'bg-gray-700 border-gray-600 text-white focus:border-blue-500' 
                    : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                }`}>
                  <option value="5">5 minutes</option>
                  <option value="10">10 minutes</option>
                  <option value="15">15 minutes</option>
                  <option value="20">20 minutes</option>
                </select>
              </div>
              <div className={`p-3 border rounded-lg transition-all duration-300 ${
                settings.darkMode ? 'border-gray-600' : 'border-gray-300'
              }`}>
                <label className={`block font-medium mb-2 transition-colors duration-300 ${
                  settings.darkMode ? 'text-gray-200' : 'text-gray-900'
                }`}>Weekly Reports</label>
                <p className={`text-sm mb-2 transition-colors duration-300 ${
                  settings.darkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>Send attendance summary every week</p>
                <select className={`w-full p-2 border rounded transition-all duration-300 ${
                  settings.darkMode 
                    ? 'bg-gray-700 border-gray-600 text-white focus:border-blue-500' 
                    : 'bg-white border-gray-300 text-gray-900 focus:border-blue-500'
                }`}>
                  <option value="friday">Every Friday</option>
                  <option value="sunday">Every Sunday</option>
                  <option value="none">Disabled</option>
                </select>
              </div>
            </div>
          </div>
        );

      case 'data':
        return (
          <div className="space-y-6">
            <div className={`rounded-lg p-6 shadow-sm transition-all duration-300 ${
              settings.darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
            }`}>
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <Download className="mr-2 h-5 w-5 text-blue-600" />
                Export Data
              </h3>
              <div className="space-y-3">
                <button 
                  onClick={() => setShowExportModal(true)}
                  className={`w-full text-left p-3 border rounded-lg transition-all duration-300 flex justify-between items-center ${
                    settings.darkMode 
                      ? 'border-gray-600 hover:bg-gray-700 text-gray-200' 
                      : 'border-gray-300 hover:bg-gray-50 text-gray-900'
                  }`}
                >
                  <span>Export Attendance Data</span>
                  <Download className="h-4 w-4 text-gray-400" />
                </button>
              </div>
            </div>

            <div className={`rounded-lg p-6 shadow-sm transition-all duration-300 ${
              settings.darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
            }`}>
              <h3 className={`text-lg font-semibold mb-4 flex items-center transition-colors duration-300 ${
                settings.darkMode ? 'text-red-400' : 'text-red-600'
              }`}>
                <Trash2 className="mr-2 h-5 w-5" />
                Data Management
              </h3>
              <div className="space-y-3">
                <button className={`w-full text-left p-3 border rounded-lg transition-all duration-300 ${
                  settings.darkMode 
                    ? 'border-red-600 hover:bg-red-900/20 text-red-400' 
                    : 'border-red-200 hover:bg-red-50 text-red-600'
                }`}>
                  Clear Cache Data
                </button>
                <button className={`w-full text-left p-3 border rounded-lg transition-all duration-300 ${
                  settings.darkMode 
                    ? 'border-red-600 hover:bg-red-900/20 text-red-400' 
                    : 'border-red-200 hover:bg-red-50 text-red-600'
                }`}>
                  Reset All Settings
                </button>
              </div>
            </div>
          </div>
        );

      case 'support':
        return (
          <div className="space-y-6">
            <div className={`rounded-lg p-6 shadow-sm transition-all duration-300 ${
              settings.darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
            }`}>
              <h3 className={`text-lg font-semibold mb-4 flex items-center transition-colors duration-300 ${
                settings.darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                <FileText className="mr-2 h-5 w-5 text-green-600" />
                Help & Support
              </h3>
              <div className="space-y-3">
                <button className={`w-full text-left p-3 border rounded-lg transition-all duration-300 ${
                  settings.darkMode 
                    ? 'border-gray-600 hover:bg-gray-700 text-gray-200' 
                    : 'border-gray-300 hover:bg-gray-50 text-gray-900'
                }`}>
                  <div className="flex justify-between items-center">
                    <span>User Guide</span>
                    <span className={`transition-colors duration-300 ${
                      settings.darkMode ? 'text-gray-400' : 'text-gray-400'
                    }`}>→</span>
                  </div>
                </button>
                <button className={`w-full text-left p-3 border rounded-lg transition-all duration-300 ${
                  settings.darkMode 
                    ? 'border-gray-600 hover:bg-gray-700 text-gray-200' 
                    : 'border-gray-300 hover:bg-gray-50 text-gray-900'
                }`}>
                  <div className="flex justify-between items-center">
                    <span>Frequently Asked Questions</span>
                    <span className={`transition-colors duration-300 ${
                      settings.darkMode ? 'text-gray-400' : 'text-gray-400'
                    }`}>→</span>
                  </div>
                </button>
                <button className={`w-full text-left p-3 border rounded-lg transition-all duration-300 ${
                  settings.darkMode 
                    ? 'border-gray-600 hover:bg-gray-700 text-gray-200' 
                    : 'border-gray-300 hover:bg-gray-50 text-gray-900'
                }`}>
                  <div className="flex justify-between items-center">
                    <span>Contact Support</span>
                    <span className={`transition-colors duration-300 ${
                      settings.darkMode ? 'text-gray-400' : 'text-gray-400'
                    }`}>→</span>
                  </div>
                </button>
                <button className={`w-full text-left p-3 border rounded-lg transition-all duration-300 ${
                  settings.darkMode 
                    ? 'border-gray-600 hover:bg-gray-700 text-gray-200' 
                    : 'border-gray-300 hover:bg-gray-50 text-gray-900'
                }`}>
                  <div className="flex justify-between items-center">
                    <span>Report a Bug</span>
                    <span className={`transition-colors duration-300 ${
                      settings.darkMode ? 'text-gray-400' : 'text-gray-400'
                    }`}>→</span>
                  </div>
                </button>
              </div>
            </div>

            <div className={`rounded-lg p-6 shadow-sm transition-all duration-300 ${
              settings.darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
            }`}>
              <h3 className={`text-lg font-semibold mb-4 transition-colors duration-300 ${
                settings.darkMode ? 'text-white' : 'text-gray-900'
              }`}>App Information</h3>
              <div className={`space-y-2 text-sm transition-colors duration-300 ${
                settings.darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                <div className="flex justify-between">
                  <span>Version</span>
                  <span>2.1.0</span>
                </div>
                <div className="flex justify-between">
                  <span>Last Updated</span>
                  <span>Sep 19, 2025</span>
                </div>
                <div className="flex justify-between">
                  <span>Build</span>
                  <span>2025.09.19</span>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className={`min-h-screen transition-all duration-300 ${
      settings.darkMode ? 'zinc-gradient-dark' : 'zinc-gradient'
    }`}>
      {/* Header */}
      <div className={`shadow-sm border-b transition-all duration-300 ${
        settings.darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
      }`}>
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className={`text-2xl font-bold transition-colors duration-300 ${
              settings.darkMode ? 'text-white' : 'text-gray-800'
            }`}>
              Settings
            </h1>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className={`w-64 shadow-sm h-screen sticky top-0 transition-all duration-300 ${
          settings.darkMode ? 'bg-gray-800' : 'bg-white'
        }`}>
          <nav className="p-4">
            {/* Back to Dashboard Button */}
            <button
              onClick={onBack}
              className={`w-full text-left p-3 rounded-lg mb-4 flex items-center space-x-3 transition-all duration-300 ${
                settings.darkMode 
                  ? 'bg-blue-900 border-blue-800 text-blue-300 hover:bg-blue-800 border' 
                  : 'bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100'
              }`}
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Back to Dashboard</span>
            </button>
            
            {/* Settings Tabs */}
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full text-left p-3 rounded-lg mb-1 flex items-center space-x-3 transition-all duration-300 ${
                  activeTab === tab.id
                    ? settings.darkMode
                      ? 'bg-gray-700 text-white border-r-2 border-blue-500'
                      : 'bg-gray-100 text-gray-900 border-r-2 border-gray-700'
                    : settings.darkMode
                      ? 'text-gray-300 hover:bg-gray-700 hover:text-white'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <tab.icon className="h-5 w-5" />
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1 p-6">
          {renderContent()}
        </div>
      </div>

      {/* Add Class Modal */}
      {showAddClassModal && <AddClassModal />}
      {/* Forgot Password Modal */}
      {showForgotPasswordModal && <ForgotPasswordModal />}
      {/* Export Modal */}
      {showExportModal && <ExportModal />}
    </div>
  );
};

export default Settings;