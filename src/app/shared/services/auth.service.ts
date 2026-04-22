// src/app/shared/services/auth.service.ts
import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../models/models';
import { DataService } from './data.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  currentUser = signal<User | null>(null);

  constructor(private data: DataService, private router: Router) {}

  login(email: string, pass: string, role: string): string | null {
    if (role === 'hod') {
      if (email === 'hod@gmail.com' && pass === '1234') {
        this.currentUser.set({ id:'hod1', name:'Dr. Rajesh Sharma', email, role:'hod', empId:'HOD001' });
        this.router.navigate(['/hod/dashboard']);
        return null;
      }
      return 'Invalid HOD credentials';
    }

    if (role === 'teacher') {
      const t = this.data.teachers().find(t => t.email === email && t.status === 'approved');
      if (t && pass === 'teacher123') {
        this.currentUser.set({ id:t.id, name:t.name, email:t.email, role:'teacher', empId:t.empId });
        this.router.navigate(['/teacher/dashboard']);
        return null;
      }
      return 'Invalid teacher credentials or account not approved';
    }

    if (role === 'student') {
      const s = this.data.students().find(s => s.status === 'approved' && (s.rollNo === email || s.rollNo === pass));
      if (s && (pass === 'student123' || pass === s.rollNo)) {
        this.currentUser.set({ id:s.id, name:s.name, email:s.rollNo, role:'student', rollNo:s.rollNo, class:s.class, section:s.section });
        this.router.navigate(['/student/dashboard']);
        return null;
      }
      return 'Invalid credentials. Use Roll No as email and password.';
    }

    return 'Unknown role';
  }

  logout() {
    this.currentUser.set(null);
    this.router.navigate(['/login']);
  }

  isLoggedIn()  { return !!this.currentUser(); }
  isHOD()       { return this.currentUser()?.role === 'hod'; }
  isTeacher()   { return this.currentUser()?.role === 'teacher'; }
  isStudent()   { return this.currentUser()?.role === 'student'; }
}
