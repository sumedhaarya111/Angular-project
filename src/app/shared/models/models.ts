// src/app/shared/models/models.ts

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'hod' | 'teacher' | 'student';
  empId?: string;
  rollNo?: string;
  class?: string;
  section?: string;
}

export interface Teacher {
  id: string;
  name: string;
  empId: string;
  email: string;
  phone: string;
  dept: string;
  type: 'full' | 'part';
  salary: number;
  subjects: string[];
  status: 'pending' | 'approved' | 'rejected';
}

export interface Student {
  id: string;
  rollNo: string;
  name: string;
  class: string;
  section: string;
  session: string;
  teacherId: string;
  phone: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface TimetableEntry {
  id: string;
  class: string;
  section: string;
  day: string;
  period: number;
  time: string;
  subject: string;
  teacherId: string;
  roomId: string;
  approved: boolean;
}

export interface Room {
  id: string;
  number: string;
  type: string;
  capacity: number;
  floor: number;
  status: 'available' | 'occupied';
  features: string[];
}

export interface RoomAllocation {
  id: string;
  roomId: string;
  teacherId: string;
  class: string;
  section: string;
  date: string;
  startTime: string;
  endTime: string;
  purpose: string;
  approved: boolean;
}

export interface AttendanceRecord {
  id: string;
  date: string;
  teacherId: string;
  timetableId: string;
  studentId: string;
  status: 'present' | 'absent';
  class: string;
  section: string;
}

export interface TeacherAttendance {
  id: string;
  date: string;
  teacherId: string;
  timetableId?: string;
  periodsCount: number;
  salary: number;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
}

export interface Announcement {
  id: string;
  from: string;
  fromName: string;
  role: string;
  to: string;
  title: string;
  body: string;
  date: string;
  pinned: boolean;
}

export interface Permissions {
  teacher: {
    viewStudents: boolean;
    takeAttendance: boolean;
    viewAttendance: boolean;
    makeAnnouncements: boolean;
    viewTimetable: boolean;
    requestRoom: boolean;
    markSalary: boolean;
  };
  student: {
    viewTimetable: boolean;
    viewAttendance: boolean;
    viewAnnouncements: boolean;
  };
}
