// src/app/shared/services/data.service.ts
import { Injectable, signal } from '@angular/core';
import {
  Teacher, Student, TimetableEntry, Room, RoomAllocation,
  AttendanceRecord, TeacherAttendance, Announcement, Permissions
} from '../models/models';

function uid(): string { return 'id' + Math.random().toString(36).substr(2, 9); }
export function today(): string { return new Date().toISOString().split('T')[0]; }
export function nowStr(): string { return new Date().toLocaleString(); }
export function initials(name: string): string { return name.split(' ').map(w => w[0]).join('').substr(0, 2).toUpperCase(); }
export function avatarColor(name: string): string {
  const colors = ['#e94560','#00b4d8','#06d6a0','#f5a623','#7b2d8b','#0f3460'];
  return colors[name.charCodeAt(0) % colors.length];
}

export const DAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
export const PERIODS = [1,2,3,4,5,6];
export const PERIOD_TIMES: Record<number,string> = {1:'9:00-10:00',2:'10:00-11:00',3:'11:00-12:00',4:'12:00-13:00',5:'14:00-15:00',6:'15:00-16:00'};
export const CLASSES = ['MCA','BCA','BSc CS','MCA (Lateral)','MSc CS'];
export const SESSIONS = ['2023-24','2024-25','2025-26'];
export const SUBJECTS = ['Data Structures','Algorithms','Database Management','Operating Systems','Networks','Web Technology','Software Engineering','Computer Graphics','AI/ML','Cloud Computing'];
export const TT_COLORS = ['#1a3a5c','#1a4a3c','#4a1a3c','#3a3a1a','#1a1a4a','#4a1a1a','#2a1a4a','#4a2a1a'];

@Injectable({ providedIn: 'root' })
export class DataService {

  teachers = signal<Teacher[]>([
    {id:'t1',name:'Prof. Anjali Mehta',empId:'EMP101',email:'anjali@school.com',phone:'9876543211',dept:'Computer Science',type:'full',salary:3200,subjects:['Data Structures','Algorithms'],status:'approved'},
    {id:'t2',name:'Prof. Vikram Singh',empId:'EMP102',email:'vikram@school.com',phone:'9876543212',dept:'Computer Science',type:'part',salary:1800,subjects:['Database Management'],status:'approved'},
    {id:'t3',name:'Prof. Priya Patel',empId:'EMP103',email:'priya@school.com',phone:'9876543213',dept:'Computer Science',type:'full',salary:3200,subjects:['Operating Systems','Networks'],status:'approved'},
    {id:'t4',name:'Mr. Rohit Kumar',empId:'EMP104',email:'rohit@school.com',phone:'9876543214',dept:'Computer Science',type:'part',salary:1800,subjects:['Web Technology'],status:'pending'},
  ]);

  students = signal<Student[]>([
    {id:'s1',rollNo:'MCA2024001',name:'Aakash Gupta',class:'MCA',section:'A',session:'2024-25',teacherId:'t1',phone:'9988776655',status:'approved'},
    {id:'s2',rollNo:'MCA2024002',name:'Prerna Sharma',class:'MCA',section:'A',session:'2024-25',teacherId:'t1',phone:'9988776644',status:'approved'},
    {id:'s3',rollNo:'MCA2024003',name:'Rahul Verma',class:'MCA',section:'B',session:'2024-25',teacherId:'t2',phone:'9988776633',status:'approved'},
    {id:'s4',rollNo:'BCA2024001',name:'Simran Kaur',class:'BCA',section:'A',session:'2024-25',teacherId:'t3',phone:'9988776622',status:'approved'},
    {id:'s5',rollNo:'BCA2024002',name:'Dev Patel',class:'BCA',section:'A',session:'2024-25',teacherId:'t3',phone:'9988776611',status:'pending'},
    {id:'s6',rollNo:'MCA2024004',name:'Nisha Joshi',class:'MCA',section:'A',session:'2024-25',teacherId:'t1',phone:'9988776600',status:'pending'},
  ]);

  rooms = signal<Room[]>([
    {id:'r1',number:'101',type:'Classroom',capacity:60,floor:1,status:'available',features:['Projector','AC']},
    {id:'r2',number:'102',type:'Classroom',capacity:60,floor:1,status:'available',features:['Projector','AC']},
    {id:'r3',number:'201',type:'Lab',capacity:30,floor:2,status:'available',features:['Computers','AC','Projector']},
    {id:'r4',number:'202',type:'Seminar Hall',capacity:120,floor:2,status:'available',features:['Smart Board','AC','Mic System']},
    {id:'r5',number:'Staff-01',type:'Staff Room',capacity:20,floor:0,status:'available',features:['AC']},
  ]);

  timetable = signal<TimetableEntry[]>([
    {id:'tt1',class:'MCA',section:'A',day:'Monday',period:1,time:'9:00-10:00',subject:'Data Structures',teacherId:'t1',roomId:'r1',approved:true},
    {id:'tt2',class:'MCA',section:'A',day:'Monday',period:2,time:'10:00-11:00',subject:'Algorithms',teacherId:'t1',roomId:'r1',approved:true},
    {id:'tt3',class:'MCA',section:'A',day:'Tuesday',period:1,time:'9:00-10:00',subject:'Database Management',teacherId:'t2',roomId:'r2',approved:true},
    {id:'tt4',class:'MCA',section:'A',day:'Wednesday',period:1,time:'9:00-10:00',subject:'Data Structures',teacherId:'t1',roomId:'r1',approved:true},
    {id:'tt5',class:'BCA',section:'A',day:'Monday',period:1,time:'9:00-10:00',subject:'Operating Systems',teacherId:'t3',roomId:'r2',approved:true},
    {id:'tt6',class:'BCA',section:'A',day:'Tuesday',period:1,time:'9:00-10:00',subject:'Networks',teacherId:'t3',roomId:'r2',approved:true},
    {id:'tt7',class:'MCA',section:'A',day:'Thursday',period:1,time:'9:00-10:00',subject:'Algorithms',teacherId:'t1',roomId:'r1',approved:false},
    {id:'tt8',class:'MCA',section:'B',day:'Monday',period:1,time:'9:00-10:00',subject:'Web Technology',teacherId:'t2',roomId:'r3',approved:true},
  ]);

  attendance = signal<AttendanceRecord[]>([
    {id:'a1',date:'2024-01-15',teacherId:'t1',timetableId:'tt1',studentId:'s1',status:'present',class:'MCA',section:'A'},
    {id:'a2',date:'2024-01-15',teacherId:'t1',timetableId:'tt1',studentId:'s2',status:'present',class:'MCA',section:'A'},
    {id:'a3',date:'2024-01-15',teacherId:'t1',timetableId:'tt1',studentId:'s3',status:'absent',class:'MCA',section:'A'},
    {id:'a4',date:'2024-01-16',teacherId:'t1',timetableId:'tt2',studentId:'s1',status:'present',class:'MCA',section:'A'},
    {id:'a5',date:'2024-01-16',teacherId:'t1',timetableId:'tt2',studentId:'s2',status:'absent',class:'MCA',section:'A'},
  ]);

  teacherAttendance = signal<TeacherAttendance[]>([
    {id:'ta1',date:'2024-01-15',teacherId:'t1',periodsCount:3,salary:1200,status:'approved',submittedAt:'2024-01-15 17:00'},
    {id:'ta2',date:'2024-01-16',teacherId:'t1',periodsCount:4,salary:1600,status:'pending',submittedAt:'2024-01-16 17:00'},
  ]);

  announcements = signal<Announcement[]>([
    {id:'an1',from:'hod1',fromName:'Dr. Rajesh Sharma',role:'hod',to:'all',title:'Mid-term Exam Schedule',body:'Mid-term examinations will be held from Feb 10-15. Please ensure syllabus is completed before the exams.',date:'2024-01-15 10:00',pinned:true},
    {id:'an2',from:'t1',fromName:'Prof. Anjali Mehta',role:'teacher',to:'MCA-A',title:'Assignment Submission Deadline',body:'Data Structures assignment must be submitted by Friday. Late submissions will not be accepted.',date:'2024-01-14 14:00',pinned:false},
    {id:'an3',from:'hod1',fromName:'Dr. Rajesh Sharma',role:'hod',to:'teachers',title:'Faculty Meeting',body:'All faculty members are requested to attend the monthly meeting on Saturday at 10 AM in Conference Room.',date:'2024-01-13 09:00',pinned:false},
  ]);

  roomAllocations = signal<RoomAllocation[]>([
    {id:'ra1',roomId:'r1',teacherId:'t1',class:'MCA',section:'A',date:'2024-01-15',startTime:'09:00',endTime:'11:00',purpose:'Lecture',approved:true},
    {id:'ra2',roomId:'r3',teacherId:'t2',class:'MCA',section:'B',date:'2024-01-15',startTime:'11:00',endTime:'13:00',purpose:'Lab Session',approved:true},
    {id:'ra3',roomId:'r2',teacherId:'t3',class:'BCA',section:'A',date:'2024-01-16',startTime:'09:00',endTime:'10:00',purpose:'Lecture',approved:false},
  ]);

  permissions = signal<Permissions>({
    teacher: { viewStudents:true, takeAttendance:true, viewAttendance:true, makeAnnouncements:true, viewTimetable:true, requestRoom:true, markSalary:true },
    student: { viewTimetable:true, viewAttendance:true, viewAnnouncements:true },
  });

  // ---- Helpers ----
  getTeacher(id: string) { return this.teachers().find(t => t.id === id); }
  getRoom(id: string)    { return this.rooms().find(r => r.id === id); }
  getStudent(id: string) { return this.students().find(s => s.id === id); }

  approvedTeachers() { return this.teachers().filter(t => t.status === 'approved'); }
  approvedStudents() { return this.students().filter(s => s.status === 'approved'); }
  pendingStudents()  { return this.students().filter(s => s.status === 'pending'); }
  pendingTeachers()  { return this.teachers().filter(t => t.status === 'pending'); }
  pendingTT()        { return this.timetable().filter(t => !t.approved); }
  pendingRooms()     { return this.roomAllocations().filter(r => !r.approved); }
  pendingSalary()    { return this.teacherAttendance().filter(a => a.status === 'pending'); }
  totalPending()     { return this.pendingStudents().length + this.pendingTeachers().length + this.pendingTT().length + this.pendingRooms().length + this.pendingSalary().length; }

  // ---- Actions ----
  approveStudent(id: string) { this.students.update(arr => arr.map(s => s.id === id ? {...s, status:'approved'} : s)); }
  rejectStudent(id: string)  { this.students.update(arr => arr.filter(s => s.id !== id)); }
  approveTeacher(id: string) { this.teachers.update(arr => arr.map(t => t.id === id ? {...t, status:'approved'} : t)); }
  rejectTeacher(id: string)  { this.teachers.update(arr => arr.filter(t => t.id !== id)); }
  approveTT(id: string)      { this.timetable.update(arr => arr.map(t => t.id === id ? {...t, approved:true} : t)); }
  rejectTT(id: string)       { this.timetable.update(arr => arr.filter(t => t.id !== id)); }
  deleteTT(id: string)       { this.timetable.update(arr => arr.filter(t => t.id !== id)); }
  approveRoom(id: string)    { this.roomAllocations.update(arr => arr.map(r => r.id === id ? {...r, approved:true} : r)); }
  rejectRoom(id: string)     { this.roomAllocations.update(arr => arr.filter(r => r.id !== id)); }
  approveSalary(id: string)  { this.teacherAttendance.update(arr => arr.map(a => a.id === id ? {...a, status:'approved'} : a)); }
  rejectSalary(id: string)   { this.teacherAttendance.update(arr => arr.map(a => a.id === id ? {...a, status:'rejected'} : a)); }

  addStudent(data: Omit<Student,'id'>) { this.students.update(arr => [...arr, {...data, id:uid()}]); }
  addTeacher(data: Omit<Teacher,'id'>) { this.teachers.update(arr => [...arr, {...data, id:uid()}]); }
  addTimetable(data: Omit<TimetableEntry,'id'>) { this.timetable.update(arr => [...arr, {...data, id:uid()}]); }
  addRoom(data: Omit<Room,'id'>) { this.rooms.update(arr => [...arr, {...data, id:uid()}]); }
  addRoomAllocation(data: Omit<RoomAllocation,'id'>) { this.roomAllocations.update(arr => [...arr, {...data, id:uid()}]); }
  addAnnouncement(data: Omit<Announcement,'id'>) { this.announcements.update(arr => [{...data, id:uid()}, ...arr]); }

  updateTeacherSalary(id: string, salary: number) { this.teachers.update(arr => arr.map(t => t.id === id ? {...t, salary} : t)); }
  updatePermission(role: 'teacher'|'student', key: string, val: boolean) {
    this.permissions.update(p => ({...p, [role]: {...p[role], [key]: val}}));
  }

  submitStudentAttendance(records: Omit<AttendanceRecord,'id'>[]) {
    this.attendance.update(arr => [...arr, ...records.map(r => ({...r, id:uid()}))]);
  }

  submitTeacherPeriod(teacherId: string, periods: number, salary: number) {
    this.teacherAttendance.update(arr => [...arr, {
      id: uid(), date: today(), teacherId, periodsCount: periods,
      salary, status: 'pending', submittedAt: nowStr()
    }]);
  }

  getTimetableFor(cls: string, section: string, approvedOnly = true) {
    return this.timetable().filter(tt => tt.class === cls && tt.section === section && (!approvedOnly || tt.approved));
  }

  getStudentsFor(cls: string, section: string) {
    return this.students().filter(s => s.class === cls && s.section === section && s.status === 'approved');
  }

  getAttendanceStats(studentId: string) {
    const records = this.attendance().filter(a => a.studentId === studentId);
    const present = records.filter(a => a.status === 'present').length;
    const absent  = records.filter(a => a.status === 'absent').length;
    const rate    = records.length > 0 ? Math.round(present / records.length * 100) : 0;
    return { present, absent, total: records.length, rate };
  }

  getTeacherEarnings(teacherId: string) {
    const approved = this.teacherAttendance().filter(ta => ta.teacherId === teacherId && ta.status === 'approved');
    return approved.reduce((sum, ta) => sum + ta.salary, 0);
  }

  getTodayPeriods(teacherId: string) {
    return this.teacherAttendance().filter(ta => ta.teacherId === teacherId && ta.date === today())
               .reduce((sum, ta) => sum + ta.periodsCount, 0);
  }
}
