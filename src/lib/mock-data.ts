import type { Client, Student, Tutor, Exam, Question, Result } from './types';

export const mockClients: Client[] = [
  { id: '1', name: 'St. Xavier\'s College', status: 'Active', userCount: 1250, createdAt: '2023-01-15' },
  { id: '2', name: 'TechCorp Inc.', status: 'Active', userCount: 450, createdAt: '2023-02-20' },
  { id: '3', name: 'Global University', status: 'Inactive', userCount: 5000, createdAt: '2022-11-10' },
  { id: '4', name: 'Innovate LLC', status: 'Active', userCount: 80, createdAt: '2023-05-01' },
];

export const mockStudents: Student[] = [
  { id: 'S01', name: 'Alice Johnson', email: 'alice@example.com', batch: 'CS 2024' },
  { id: 'S02', name: 'Bob Williams', email: 'bob@example.com', batch: 'CS 2024' },
  { id: 'S03', name: 'Charlie Brown', email: 'charlie@example.com', batch: 'ME 2025' },
];

export const mockTutors: Tutor[] = [
    { id: 'T01', name: 'Dr. Alan Grant', email: 'alang@example.com', assignedBatches: 3 },
    { id: 'T02', name: 'Dr. Ellie Sattler', email: 'ellies@example.com', assignedBatches: 2 },
];

export const mockUpcomingExams: Exam[] = [
    { id: 'E01', title: 'Mid-Term: Data Structures', batch: 'CS 2024', date: '2024-09-15', status: 'Upcoming' },
    { id: 'E02', title: 'Thermodynamics Weekly Test', batch: 'ME 2025', date: '2024-09-10', status: 'Upcoming' },
];

export const mockResults: Result[] = [
    { id: 'R01', examTitle: 'Quiz 1: Introduction to AI', date: '2024-08-20', score: 85, total: 100 },
    { id: 'R02', examTitle: 'Quiz 2: Algorithms', date: '2024-08-27', score: 92, total: 100 },
];

export const mockPerformanceData = [
  { month: "Jan", score: 65 },
  { month: "Feb", score: 72 },
  { month: "Mar", score: 78 },
  { month: "Apr", score: 75 },
  { month: "May", score: 82 },
  { month: "Jun", score: 88 },
  { month: "Jul", score: 91 },
  { month: "Aug", score: 85 },
];

export const mockClientGrowthData = [
    { month: "Jan", clients: 2 },
    { month: "Feb", clients: 3 },
    { month: "Mar", clients: 5 },
    { month: "Apr", clients: 8 },
    { month: "May", clients: 12 },
    { month: "Jun", clients: 15 },
];

export const mockQuestionBank: Question[] = [
    { id: 'Q001', text: 'What is a binary search tree?', type: 'Descriptive', topic: 'Data Structures', difficulty: 'Easy' },
    { id: 'Q002', text: 'Which of the following is not an O(n log n) sorting algorithm?', type: 'MCQ', topic: 'Algorithms', difficulty: 'Medium' },
    { id: 'Q003', text: 'Write a function to reverse a linked list.', type: 'Coding', topic: 'Data Structures', difficulty: 'Medium' },
    { id: 'Q004', text: 'Explain the concept of polymorphism in OOP.', type: 'Descriptive', topic: 'Programming', difficulty: 'Easy' },
    { id: 'Q005', text: 'What is the time complexity of a hash table insertion?', type: 'MCQ', topic: 'Data Structures', difficulty: 'Hard' },
];

export const mockNotifications = [
    { id: '1', title: 'Results Published', description: 'Results for "Quiz 2: Algorithms" are now available.'},
    { id: '2', title: 'Exam Reminder', description: 'Your "Mid-Term: Data Structures" exam is scheduled for tomorrow.'},
    { id: '3', title: 'New Announcement', description: 'Welcome to the Fall 2024 semester!'},
];
