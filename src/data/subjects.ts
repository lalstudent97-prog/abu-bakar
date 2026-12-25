import type {SubjectId, SubjectInfo} from '../types';

export const SUBJECTS: SubjectInfo[] = [
  {
    id: 'computer-fundamentals',
    name: 'Computer Fundamentals',
    shortName: 'Fundamentals',
    code: 'CF-101',
    description: 'Hardware, CPU, RAM vs ROM, operating systems, input/output devices, and binary basics.',
    accentBg: 'bg-blue-50',
    accentText: 'text-blue-700',
    accentBorder: 'border-blue-200',
  },
  {
    id: 'ms-word',
    name: 'MS Word',
    shortName: 'MS Word',
    code: 'MW-102',
    description: 'Document formatting, styles, page layout, tables, mail merge, and printing.',
    accentBg: 'bg-indigo-50',
    accentText: 'text-indigo-700',
    accentBorder: 'border-indigo-200',
  },
  {
    id: 'excel',
    name: 'Excel',
    shortName: 'Excel',
    code: 'EX-103',
    description: 'Workbooks, formulas, SUM/AVERAGE/IF functions, cell references, sorting, and charts.',
    accentBg: 'bg-violet-50',
    accentText: 'text-violet-700',
    accentBorder: 'border-violet-200',
  },
  {
    id: 'powerpoint',
    name: 'PowerPoint',
    shortName: 'PowerPoint',
    code: 'PP-104',
    description: 'Slide master, layouts, transitions, animations, visual hierarchy, and presenting.',
    accentBg: 'bg-purple-50',
    accentText: 'text-purple-700',
    accentBorder: 'border-purple-200',
  },
  {
    id: 'graphic-designing',
    name: 'Graphic Designing',
    shortName: 'Graphics',
    code: 'GD-105',
    description: 'Color theory, typography, raster vs vector, layers, masks, and print/web export.',
    accentBg: 'bg-sky-50',
    accentText: 'text-sky-700',
    accentBorder: 'border-sky-200',
  },
];

export const SUBJECT_MAP: Record<SubjectId, SubjectInfo> = SUBJECTS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<SubjectId, SubjectInfo>,
);

export const INSTITUTE_LOGO_URL = '/src/assets/images/lal_institute_logo_1798182397812.jpg';
export const HERO_BANNER_URL = '/src/assets/images/hero_campus_banner_1798182398606.jpg';
export const STUDENT_AVATAR_URL = '/src/assets/images/student_avatar_ali_1798182398021.jpg';
