// src/app/teacher/teacher-layout.component.ts
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { AuthService } from '../shared/services/auth.service';
import { DataService, initials, avatarColor } from '../shared/services/data.service';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-teacher-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterModule],
  template: `
    <div class="app">
      <aside class="sidebar" [class.collapsed]="collapsed()">
        <div class="brand">
          <div class="brand-logo">
            <div class="brand-icon">🎓</div>
            <div class="brand-text">
              <div class="brand-name">SmartClass</div>
              <div class="brand-sub">SCHEDULER PRO</div>
            </div>
          </div>
        </div>
        <div class="sidebar-user">
          <div class="avatar" [style.background]="avatarColor(user()?.name||'')" style="width:38px;height:38px;font-size:14px;color:#fff">{{initials(user()?.name||'')}}</div>
          <div class="user-info">
            <div class="user-name">{{user()?.name}}</div>
            <div class="user-role">TEACHER · {{user()?.empId}}</div>
          </div>
        </div>
        <nav class="sidebar-nav">
          <div class="nav-section">Main</div>
          <a routerLink="/teacher/dashboard"    class="nav-item" routerLinkActive="active"><span class="icon">🏠</span><span class="nav-label">Dashboard</span></a>
          <ng-container *ngIf="perms().viewTimetable">
            <a routerLink="/teacher/timetable"  class="nav-item" routerLinkActive="active"><span class="icon">🗓️</span><span class="nav-label">My Timetable</span></a>
          </ng-container>
          <ng-container *ngIf="perms().takeAttendance">
            <a routerLink="/teacher/attendance" class="nav-item" routerLinkActive="active"><span class="icon">✅</span><span class="nav-label">Take Attendance</span></a>
          </ng-container>
          <ng-container *ngIf="perms().viewAttendance">
            <a routerLink="/teacher/att-report" class="nav-item" routerLinkActive="active"><span class="icon">📊</span><span class="nav-label">Attendance Report</span></a>
          </ng-container>
          <ng-container *ngIf="perms().requestRoom">
            <a routerLink="/teacher/rooms"      class="nav-item" routerLinkActive="active"><span class="icon">🏛️</span><span class="nav-label">Room Allocation</span></a>
          </ng-container>
          <ng-container *ngIf="perms().markSalary">
            <a routerLink="/teacher/salary"     class="nav-item" routerLinkActive="active"><span class="icon">💰</span><span class="nav-label">My Salary</span></a>
          </ng-container>
          <ng-container *ngIf="perms().makeAnnouncements">
            <a routerLink="/teacher/announcements" class="nav-item" routerLinkActive="active"><span class="icon">📢</span><span class="nav-label">Announcements</span></a>
          </ng-container>
          <a routerLink="/teacher/profile"      class="nav-item" routerLinkActive="active"><span class="icon">👤</span><span class="nav-label">My Profile</span></a>
        </nav>
        <div class="sidebar-footer">
          <div class="nav-item logout" (click)="logout()"><span class="icon">🚪</span><span class="nav-label">Logout</span></div>
        </div>
      </aside>
      <div class="main">
        <header class="topbar">
          <button class="btn-icon" (click)="toggleSidebar()">☰</button>
          <div class="topbar-title">{{pageTitle()}}</div>
          <div class="topbar-actions">
            <span style="font-size:12px;color:var(--text2)">📅 {{dateStr}}</span>
          </div>
        </header>
        <div class="content fade-in"><router-outlet /></div>
      </div>
    </div>
  `,
  styles: [`
    .app{display:flex;height:100vh;overflow:hidden}
    .sidebar{width:260px;min-width:260px;background:var(--surface);border-right:1px solid var(--border);display:flex;flex-direction:column;transition:width .3s;overflow-y:auto;overflow-x:hidden;z-index:100}
    .sidebar.collapsed{width:68px;min-width:68px}
    .sidebar.collapsed .brand-text,.sidebar.collapsed .user-info,.sidebar.collapsed .nav-label,.sidebar.collapsed .nav-section{display:none}
    .main{flex:1;display:flex;flex-direction:column;overflow:hidden}
    .brand{padding:20px 16px;border-bottom:1px solid var(--border);flex-shrink:0}
    .brand-logo{display:flex;align-items:center;gap:10px}
    .brand-icon{width:36px;height:36px;background:linear-gradient(135deg,var(--teal),var(--info));border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0}
    .brand-name{font-size:13px;font-weight:700;color:var(--text);letter-spacing:.5px}
    .brand-sub{font-size:10px;color:var(--text2);letter-spacing:1px}
    .sidebar-user{padding:12px 16px;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:10px}
    .user-name{font-size:13px;font-weight:600;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .user-role{font-size:11px;color:var(--text2)}
    .sidebar-nav{flex:1;padding:8px 0}
    .nav-section{padding:8px 16px 4px;font-size:10px;font-weight:600;color:var(--text3);letter-spacing:1.5px;text-transform:uppercase}
    .nav-item{display:flex;align-items:center;gap:10px;padding:10px 16px;cursor:pointer;transition:all .2s;color:var(--text2);font-size:13px;text-decoration:none}
    .nav-item:hover{background:var(--surface2);color:var(--text)}
    .nav-item.active{background:linear-gradient(90deg,rgba(0,180,216,.15),transparent);color:var(--teal);border-left:3px solid var(--teal)}
    .nav-item.logout{color:var(--danger)}
    .icon{width:20px;height:20px;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0}
    .sidebar-footer{padding:12px 16px;border-top:1px solid var(--border)}
    .topbar{height:64px;background:var(--surface);border-bottom:1px solid var(--border);display:flex;align-items:center;padding:0 24px;gap:16px;flex-shrink:0}
    .topbar-title{flex:1;font-size:16px;font-weight:600;color:var(--text)}
    .topbar-actions{display:flex;align-items:center;gap:12px}
    .content{flex:1;overflow-y:auto;padding:24px;background:var(--bg)}
  `]
})
export class TeacherLayoutComponent {
  collapsed = signal(false);
  initials = initials; avatarColor = avatarColor;
  dateStr = new Date().toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' });
  pageTitle = signal('Dashboard');

  pageTitles: Record<string,string> = {
    '/teacher/dashboard':'Dashboard','/teacher/timetable':'My Timetable',
    '/teacher/attendance':'Take Attendance','/teacher/att-report':'Attendance Report',
    '/teacher/rooms':'Room Allocation','/teacher/salary':'My Salary',
    '/teacher/announcements':'Announcements','/teacher/profile':'My Profile',
  };

  constructor(public auth: AuthService, public data: DataService, private router: Router) {
    this.router.events.pipe(filter(e => e instanceof NavigationEnd)).subscribe((e: any) => {
      this.pageTitle.set(this.pageTitles[e.urlAfterRedirects] || 'Teacher Portal');
    });
  }
  user()  { return this.auth.currentUser(); }
  perms() { return this.data.permissions().teacher; }
  toggleSidebar() { this.collapsed.update(v => !v); }
  logout(){ this.auth.logout(); }
}
