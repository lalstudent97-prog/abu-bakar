import type {QuizResult, StudentProfile, StudyTask} from '../types';
import {STUDENT_AVATAR_URL} from './subjects';

export const DEFAULT_PROFILE: StudentProfile = {
  name: 'Ali Raza',
  rollNumber: 'LAL-2026-041',
  program: 'Diploma in Information Technology (DIT)',
  batch: 'Morning Batch · Semester 1',
  campus: 'LAL Computer Institute, Nawabshah',
  avatarUrl: STUDENT_AVATAR_URL,
};

export const DEFAULT_QUIZ_RESULTS: QuizResult[] = [
  {
    id: 'demo-qr-1',
    subjectId: 'computer-fundamentals',
    score: 9,
    total: 10,
    completedAt: 'Dec 23, 2026',
  },
  {
    id: 'demo-qr-2',
    subjectId: 'ms-word',
    score: 8,
    total: 10,
    completedAt: 'Dec 22, 2026',
  },
  {
    id: 'demo-qr-3',
    subjectId: 'excel',
    score: 7,
    total: 10,
    completedAt: 'Dec 20, 2026',
  },
];

export const DEFAULT_TASKS: StudyTask[] = [
  {
    id: 'task-1',
    subject: 'Excel',
    time: '09:30',
    duration: '45 min',
    title: 'Practice SUM, AVERAGE, and IF marksheet formula',
    day: 'Today',
    completed: true,
  },
  {
    id: 'task-2',
    subject: 'MS Word',
    time: '11:00',
    duration: '30 min',
    title: 'Create a formatted CV using Heading Styles and tables',
    day: 'Today',
    completed: false,
  },
  {
    id: 'task-3',
    subject: 'Graphic Designing',
    time: '16:00',
    duration: '60 min',
    title: 'Review RGB vs CMYK and design an institute event flyer',
    day: 'Today',
    completed: false,
  },
  {
    id: 'task-4',
    subject: 'PowerPoint',
    time: '18:30',
    duration: '40 min',
    title: 'Build a 5-slide intro presentation using Slide Master',
    day: 'Daily',
    completed: false,
  },
  {
    id: 'task-5',
    subject: 'Computer Fundamentals',
    time: '20:00',
    duration: '30 min',
    title: 'Revise RAM vs ROM and binary unit conversions for quiz',
    day: 'Today',
    completed: false,
  },
];

export const STARTER_PROMPTS = {
  english: [
    'Explain RAM vs ROM simply',
    'How does the IF formula work in Excel?',
    'Difference between RGB and CMYK',
    'How to use Mail Merge in MS Word?',
  ],
  roman_urdu: [
    'RAM aur ROM mein kya farq hai?',
    'Excel mein IF formula asaan alfaaz mein samjhayein',
    'PowerPoint slides ko professional kaise banayein?',
    'Raster aur Vector graphics kya hotay hain?',
  ],
  urdu: [
    'ریم (RAM) اور روم (ROM) میں کیا فرق ہے؟',
    'ایکسل میں SUM اور IF فارمولا کیسے استعمال کریں؟',
    'ایم ایس ورڈ میں میل مرج کیا ہوتا ہے؟',
    'گرافک ڈیزائننگ میں RGB اور CMYK کا فرق بتائیں',
  ],
};
