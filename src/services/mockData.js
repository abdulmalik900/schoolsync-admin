export const dashboardStats = {
  totalStudents: 1245,
  totalTeachers: 86,
  attendanceToday: 94.5,
  revenueMonthly: 125000,
};

export const revenueData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  datasets: [
    {
      label: 'Fees Collected ($)',
      data: [65000, 59000, 80000, 81000, 56000, 55000, 40000, 90000, 105000, 110000, 125000, 130000],
      fill: true,
      backgroundColor: 'rgba(111, 209, 215, 0.2)',
      borderColor: '#6FD1D7',
      tension: 0.4,
    },
  ],
};

export const attendanceData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
  datasets: [
    {
      label: 'Present (%)',
      data: [95, 96, 94, 97, 93],
      backgroundColor: '#3B7597',
      borderRadius: 4,
    },
    {
      label: 'Absent (%)',
      data: [5, 4, 6, 3, 7],
      backgroundColor: '#ef4444',
      borderRadius: 4,
    },
  ],
};

export const mockStudents = [
  { id: 'STU-001', name: 'Alice Johnson', grade: '10th', status: 'Active', rollNo: '101' },
  { id: 'STU-002', name: 'Bob Smith', grade: '9th', status: 'Active', rollNo: '102' },
  { id: 'STU-003', name: 'Charlie Brown', grade: '11th', status: 'Pending', rollNo: '103' },
  { id: 'STU-004', name: 'Diana Prince', grade: '12th', status: 'Active', rollNo: '104' },
  { id: 'STU-005', name: 'Evan Wright', grade: '10th', status: 'Inactive', rollNo: '105' },
];

export const mockTeachers = [
  { id: 'TCH-001', name: 'Sarah Miller', subject: 'Mathematics', status: 'Active', experience: '8 Years' },
  { id: 'TCH-002', name: 'James Wilson', subject: 'Physics', status: 'Active', experience: '12 Years' },
  { id: 'TCH-003', name: 'Emily Davis', subject: 'Literature', status: 'On Leave', experience: '5 Years' },
  { id: 'TCH-004', name: 'Michael Brown', subject: 'History', status: 'Active', experience: '10 Years' },
];

export const mockFees = [
  { id: 'FEE-1001', student: 'Alice Johnson', amount: '$500', dueDate: '2026-06-01', status: 'Paid' },
  { id: 'FEE-1002', student: 'Bob Smith', amount: '$500', dueDate: '2026-06-01', status: 'Pending' },
  { id: 'FEE-1003', student: 'Charlie Brown', amount: '$500', dueDate: '2026-05-01', status: 'Overdue' },
];

export const mockExams = [
  { id: 'EX-01', title: 'Mid-Term Mathematics', class: '10th Grade', date: '2026-06-15', status: 'Upcoming' },
  { id: 'EX-02', title: 'Final Physics', class: '12th Grade', date: '2026-06-20', status: 'Upcoming' },
  { id: 'EX-03', title: 'Unit Test Literature', class: '9th Grade', date: '2026-05-10', status: 'Completed' },
];

export const mockNotifications = [
  { id: 1, title: 'System Maintenance', message: 'The system will be down for maintenance this Sunday at 2 AM.', type: 'Warning', date: '2 hours ago' },
  { id: 2, title: 'New Teacher Onboarded', message: 'Welcome Ms. Clara to the Science department.', type: 'Info', date: '5 hours ago' },
  { id: 3, title: 'Exam Results Published', message: '10th grade mid-term results are now available.', type: 'Success', date: '1 day ago' },
];

export const mockClasses = [
  { id: 'CLS-10A', name: '10th Grade - Section A', classTeacher: 'Sarah Miller', capacity: '35', strength: '32' },
  { id: 'CLS-10B', name: '10th Grade - Section B', classTeacher: 'Michael Brown', capacity: '35', strength: '34' },
  { id: 'CLS-11A', name: '11th Grade - Science', classTeacher: 'James Wilson', capacity: '40', strength: '38' },
];

export const mockLibrary = [
  { id: 'BK-101', title: 'Advanced Physics', author: 'Dr. H.C. Verma', category: 'Science', status: 'Available' },
  { id: 'BK-102', title: 'World History', author: 'Norma J.', category: 'History', status: 'Issued' },
  { id: 'BK-103', title: 'Calculus Vol 1', author: 'Tom Apostol', category: 'Mathematics', status: 'Available' },
];
