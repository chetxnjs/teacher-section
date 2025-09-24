import jsPDF from 'jspdf';
import 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';

// Sample student data - in a real app, this would come from an API
const studentsData = {
  'CS-1': [
    { name: 'Aarav Sharma', class: 'CS-1', attendance: 87, contact: '+91 98765 43210' },
    { name: 'Diya Patel', class: 'CS-1', attendance: 92, contact: '+91 98765 43211' },
    { name: 'Arjun Singh', class: 'CS-1', attendance: 78, contact: '+91 98765 43212' },
    { name: 'Ananya Gupta', class: 'CS-1', attendance: 95, contact: '+91 98765 43213' },
    { name: 'Kiran Kumar', class: 'CS-1', attendance: 83, contact: '+91 98765 43214' },
    { name: 'Priya Reddy', class: 'CS-1', attendance: 89, contact: '+91 98765 43215' },
    { name: 'Rohit Mehta', class: 'CS-1', attendance: 76, contact: '+91 98765 43216' },
    { name: 'Sneha Jain', class: 'CS-1', attendance: 91, contact: '+91 98765 43217' },
    { name: 'Vikram Rao', class: 'CS-1', attendance: 85, contact: '+91 98765 43218' },
    { name: 'Kavya Nair', class: 'CS-1', attendance: 88, contact: '+91 98765 43219' }
  ],
  'CS-2': [
    { name: 'Ravi Agarwal', class: 'CS-2', attendance: 94, contact: '+91 98765 43220' },
    { name: 'Meera Iyer', class: 'CS-2', attendance: 89, contact: '+91 98765 43221' },
    { name: 'Siddharth Joshi', class: 'CS-2', attendance: 82, contact: '+91 98765 43222' },
    { name: 'Pooja Bansal', class: 'CS-2', attendance: 96, contact: '+91 98765 43223' },
    { name: 'Amit Verma', class: 'CS-2', attendance: 79, contact: '+91 98765 43224' },
    { name: 'Nisha Pandey', class: 'CS-2', attendance: 93, contact: '+91 98765 43225' },
    { name: 'Deepak Soni', class: 'CS-2', attendance: 87, contact: '+91 98765 43226' },
    { name: 'Ritika Kapoor', class: 'CS-2', attendance: 90, contact: '+91 98765 43227' },
    { name: 'Manish Tiwari', class: 'CS-2', attendance: 84, contact: '+91 98765 43228' },
    { name: 'Swati Saxena', class: 'CS-2', attendance: 91, contact: '+91 98765 43229' }
  ],
  'CS-3': [
    { name: 'Rajesh Malhotra', class: 'CS-3', attendance: 86, contact: '+91 98765 43230' },
    { name: 'Neha Chopra', class: 'CS-3', attendance: 92, contact: '+91 98765 43231' },
    { name: 'Suresh Yadav', class: 'CS-3', attendance: 75, contact: '+91 98765 43232' },
    { name: 'Anjali Mishra', class: 'CS-3', attendance: 89, contact: '+91 98765 43233' },
    { name: 'Naveen Bhatia', class: 'CS-3', attendance: 81, contact: '+91 98765 43234' },
    { name: 'Divya Arora', class: 'CS-3', attendance: 94, contact: '+91 98765 43235' },
    { name: 'Harish Goel', class: 'CS-3', attendance: 77, contact: '+91 98765 43236' },
    { name: 'Simran Kaur', class: 'CS-3', attendance: 88, contact: '+91 98765 43237' },
    { name: 'Gaurav Sethi', class: 'CS-3', attendance: 83, contact: '+91 98765 43238' },
    { name: 'Rashmi Singh', class: 'CS-3', attendance: 90, contact: '+91 98765 43239' }
  ]
};

const subjectMapping = {
  'CS-1': 'Computer Science 101',
  'CS-2': 'Data Structures',
  'CS-3': 'Advanced Programming'
};

export const exportAttendancePDF = (subject) => {
  const doc = new jsPDF();
  const currentDate = new Date().toLocaleDateString('en-IN');
  
  if (subject && studentsData[subject]) {
    // Export single subject
    const students = studentsData[subject];
    const subjectName = subjectMapping[subject];
    
    // Header
    doc.setFontSize(20);
    doc.text('Attendance Report', 105, 20, { align: 'center' });
    
    doc.setFontSize(14);
    doc.text(`Subject: ${subjectName} (${subject})`, 20, 35);
    doc.text(`Date: ${currentDate}`, 20, 45);
    doc.text(`Total Students: ${students.length}`, 20, 55);
    
    // Calculate statistics
    const avgAttendance = students.reduce((sum, student) => sum + student.attendance, 0) / students.length;
    doc.text(`Average Attendance: ${avgAttendance.toFixed(1)}%`, 20, 65);
    
    // Table
    const tableData = students.map((student, index) => [
      index + 1,
      student.name,
      student.class,
      `${student.attendance}%`,
      student.contact
    ]);
    
    (doc).autoTable({
      head: [['S.No.', 'Student Name', 'Class', 'Attendance %', 'Contact Number']],
      body: tableData,
      startY: 75,
      styles: {
        fontSize: 10,
        cellPadding: 3
      },
      headStyles: {
        fillColor: [41, 128, 185],
        textColor: 255
      },
      alternateRowStyles: {
        fillColor: [245, 245, 245]
      }
    });
    
    doc.save(`${subject}_Attendance_Report_${currentDate.replace(/\//g, '-')}.pdf`);
  } else {
    // Export all subjects
    doc.setFontSize(20);
    doc.text('Complete Attendance Report', 105, 20, { align: 'center' });
    
    doc.setFontSize(12);
    doc.text(`Date: ${currentDate}`, 20, 35);
    
    let yPosition = 50;
    
    Object.keys(studentsData).forEach((subjectKey) => {
      const students = studentsData[subjectKey];
      const subjectName = subjectMapping[subjectKey];
      
      // Check if we need a new page
      if (yPosition > 250) {
        doc.addPage();
        yPosition = 20;
      }
      
      doc.setFontSize(14);
      doc.text(`${subjectName} (${subjectKey})`, 20, yPosition);
      yPosition += 10;
      
      const avgAttendance = students.reduce((sum, student) => sum + student.attendance, 0) / students.length;
      doc.setFontSize(10);
      doc.text(`Students: ${students.length} | Average: ${avgAttendance.toFixed(1)}%`, 20, yPosition);
      yPosition += 15;
      
      const tableData = students.slice(0, 5).map((student, index) => [
        index + 1,
        student.name,
        `${student.attendance}%`,
        student.contact
      ]);
      
      doc.autoTable({
        head: [['S.No.', 'Student Name', 'Attendance %', 'Contact']],
        body: tableData,
        startY: yPosition,
        styles: {
          fontSize: 8,
          cellPadding: 2
        },
        headStyles: {
          fillColor: [52, 152, 219],
          textColor: 255
        }
      });
      
      yPosition = doc.lastAutoTable.finalY + 15;
    });
    
    doc.save(`Complete_Attendance_Report_${currentDate.replace(/\//g, '-')}.pdf`);
  }
};

export const exportAttendanceExcel = (subject) => {
  const currentDate = new Date().toLocaleDateString('en-IN');
  
  if (subject && studentsData[subject]) {
    // Export single subject
    const students = studentsData[subject];
    const subjectName = subjectMapping[subject];
    
    const wsData = [
      [`${subjectName} (${subject}) - Attendance Report`],
      [`Date: ${currentDate}`],
      [`Total Students: ${students.length}`],
      [`Average Attendance: ${(students.reduce((sum, s) => sum + s.attendance, 0) / students.length).toFixed(1)}%`],
      [], // Empty row
      ['S.No.', 'Student Name', 'Class', 'Subject', 'Attendance %', 'Contact Number'],
      ...students.map((student, index) => [
        index + 1,
        student.name,
        student.class,
        subjectName,
        `${student.attendance}%`,
        student.contact
      ])
    ];
    
    const ws = XLSX.utils.aoa_to_sheet(wsData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, subject);
    
    const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    const data = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    saveAs(data, `${subject}_Attendance_Report_${currentDate.replace(/\//g, '-')}.xlsx`);
  } else {
    // Export all subjects in separate sheets
    const wb = XLSX.utils.book_new();
    
    Object.keys(studentsData).forEach((subjectKey) => {
      const students = studentsData[subjectKey];
      const subjectName = subjectMapping[subjectKey];
      
      const wsData = [
        [`${subjectName} - Attendance Report`],
        [`Date: ${currentDate}`],
        [`Total Students: ${students.length}`],
        [`Average Attendance: ${(students.reduce((sum, s) => sum + s.attendance, 0) / students.length).toFixed(1)}%`],
        [], // Empty row
        ['S.No.', 'Student Name', 'Class', 'Subject', 'Attendance %', 'Contact Number'],
        ...students.map((student, index) => [
          index + 1,
          student.name,
          student.class,
          subjectName,
          `${student.attendance}%`,
          student.contact
        ])
      ];
      
      const ws = XLSX.utils.aoa_to_sheet(wsData);
      XLSX.utils.book_append_sheet(wb, ws, subjectKey);
    });
    
    // Summary sheet
    const summaryData = [
      ['Complete Attendance Summary'],
      [`Date: ${currentDate}`],
      [],
      ['Subject', 'Total Students', 'Average Attendance', 'Subject Name'],
      ...Object.keys(studentsData).map((subjectKey) => {
        const students = studentsData[subjectKey];
        const avgAttendance = students.reduce((sum, s) => sum + s.attendance, 0) / students.length;
        return [
          subjectKey,
          students.length,
          `${avgAttendance.toFixed(1)}%`,
          subjectMapping[subjectKey]
        ];
      })
    ];
    
    const summaryWs = XLSX.utils.aoa_to_sheet(summaryData);
    XLSX.utils.book_append_sheet(wb, summaryWs, 'Summary');
    
    const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    const data = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    saveAs(data, `Complete_Attendance_Report_${currentDate.replace(/\//g, '-')}.xlsx`);
  }
};

export const exportStudentList = (format, subject) => {
  if (format === 'pdf') {
    exportAttendancePDF(subject);
  } else {
    exportAttendanceExcel(subject);
  }
};