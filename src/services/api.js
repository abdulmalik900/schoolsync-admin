import { dashboardStats, mockStudents, mockTeachers, mockFees, mockExams, mockNotifications, mockClasses, mockLibrary } from './mockData';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const fetchDashboardStats = async () => {
  await delay(800);
  return dashboardStats;
};

export const fetchStudents = async () => {
  await delay(1000);
  return mockStudents;
};

export const fetchTeachers = async () => {
  await delay(900);
  return mockTeachers;
};

export const fetchFees = async () => {
  await delay(800);
  return mockFees;
};

export const fetchExams = async () => {
  await delay(1100);
  return mockExams;
};

export const fetchNotifications = async () => {
  await delay(600);
  return mockNotifications;
};

export const fetchClasses = async () => {
  await delay(700);
  return mockClasses;
};

export const fetchLibrary = async () => {
  await delay(900);
  return mockLibrary;
};
