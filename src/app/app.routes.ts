// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { authGuard } from './shared/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./auth/login.component').then(m => m.LoginComponent) },

  // HOD routes
  { path: 'hod', canActivate: [authGuard], data: { role: 'hod' },
    loadComponent: () => import('./hod/hod-layout.component').then(m => m.HodLayoutComponent),
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard',    loadComponent: () => import('./hod/hod-dashboard.component').then(m => m.HodDashboardComponent) },
      { path: 'admissions',   loadComponent: () => import('./hod/admissions.component').then(m => m.AdmissionsComponent) },
      { path: 'students',     loadComponent: () => import('./hod/students.component').then(m => m.StudentsComponent) },
      { path: 'teachers',     loadComponent: () => import('./hod/teachers.component').then(m => m.TeachersComponent) },
      { path: 'timetable',    loadComponent: () => import('./hod/timetable.component').then(m => m.TimetableComponent) },
      { path: 'rooms',        loadComponent: () => import('./hod/rooms.component').then(m => m.RoomsComponent) },
      { path: 'attendance',   loadComponent: () => import('./hod/attendance.component').then(m => m.AttendanceComponent) },
      { path: 'salary',       loadComponent: () => import('./hod/salary.component').then(m => m.SalaryComponent) },
      { path: 'announcements',loadComponent: () => import('./hod/announcements.component').then(m => m.AnnouncementsComponent) },
      { path: 'permissions',  loadComponent: () => import('./hod/permissions.component').then(m => m.PermissionsComponent) },
    ]
  },

  // Teacher routes
  { path: 'teacher', canActivate: [authGuard], data: { role: 'teacher' },
    loadComponent: () => import('./teacher/teacher-layout.component').then(m => m.TeacherLayoutComponent),
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard',    loadComponent: () => import('./teacher/teacher-dashboard.component').then(m => m.TeacherDashboardComponent) },
      { path: 'timetable',    loadComponent: () => import('./teacher/teacher-timetable.component').then(m => m.TeacherTimetableComponent) },
      { path: 'attendance',   loadComponent: () => import('./teacher/take-attendance.component').then(m => m.TakeAttendanceComponent) },
      { path: 'att-report',   loadComponent: () => import('./teacher/att-report.component').then(m => m.AttReportComponent) },
      { path: 'rooms',        loadComponent: () => import('./teacher/teacher-rooms.component').then(m => m.TeacherRoomsComponent) },
      { path: 'salary',       loadComponent: () => import('./teacher/teacher-salary.component').then(m => m.TeacherSalaryComponent) },
      { path: 'announcements',loadComponent: () => import('./teacher/teacher-announcements.component').then(m => m.TeacherAnnouncementsComponent) },
      { path: 'profile',      loadComponent: () => import('./teacher/teacher-profile.component').then(m => m.TeacherProfileComponent) },
    ]
  },

  // Student routes
  { path: 'student', canActivate: [authGuard], data: { role: 'student' },
    loadComponent: () => import('./student/student-layout.component').then(m => m.StudentLayoutComponent),
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard',    loadComponent: () => import('./student/student-dashboard.component').then(m => m.StudentDashboardComponent) },
      { path: 'timetable',    loadComponent: () => import('./student/student-timetable.component').then(m => m.StudentTimetableComponent) },
      { path: 'attendance',   loadComponent: () => import('./student/student-attendance.component').then(m => m.StudentAttendanceComponent) },
      { path: 'announcements',loadComponent: () => import('./student/student-announcements.component').then(m => m.StudentAnnouncementsComponent) },
      { path: 'profile',      loadComponent: () => import('./student/student-profile.component').then(m => m.StudentProfileComponent) },
    ]
  },

  { path: '**', redirectTo: '/login' }
];
