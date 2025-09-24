import React from 'react';
import { Clock, MapPin, BookOpen, Calendar } from 'lucide-react';

const TodaysSchedule = () => {
  const schedule = [
    {
      time: '9:00 - 10:00 AM',
      subject: 'Programming in C',
      class: 'BCA 1st Year',
      section: 'A',
      topic: 'Pointers and Arrays',
      location: 'BCA 1st Year (A)'
    },
    {
      time: '10:15 - 11:15 AM',
      subject: 'Database Management System',
      class: 'BCA 2nd Year',
      section: 'B',
      topic: 'SQL Queries',
      location: 'BCA 2nd Year (B)'
    },
    {
      time: '11:30 - 12:30 PM',
      subject: 'Database Management System',
      class: 'BCA 2nd Year',
      section: 'C',
      topic: 'Linked Lists',
      location: 'BCA 2nd Year (C)'
    },
    {
      time: '2:00 - 3:00 PM',
      subject: 'MySQL',
      class: 'BCA 3rd Year',
      section: 'A',
      topic: 'Practical Implementation',
      location: 'BCA 3rd Year (A)'
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
        <Calendar className="mr-3 h-6 w-6 text-blue-600" />
        Today's Schedule
      </h3>
      
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-200 rounded-lg">
          <thead className="bg-blue-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-blue-800 uppercase tracking-wider border-b">
                Class/Section
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-blue-800 uppercase tracking-wider border-b">
                <div className="flex items-center">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Subject
                </div>
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-blue-800 uppercase tracking-wider border-b">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-2" />
                  Time
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {schedule.map((item, index) => (
              <tr key={index} className="hover:bg-blue-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  {item.class} - Section {item.section}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-bold text-gray-900">{item.subject}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-blue-800">
                  {item.time}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TodaysSchedule;