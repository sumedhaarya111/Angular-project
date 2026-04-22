// src/app/hod/hod-dashboard.component.ts
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DataService, CLASSES, SESSIONS, SUBJECTS, initials, avatarColor, today, nowStr } from '../shared/services/data.service';
import { AuthService } from '../shared/services/auth.service';
import { Student, Teacher } from '../shared/models/models';

@Component({
  selector: 'app-hod-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="page-header">
      <div>
        <div class="page-title">Welcome, Dr. Sharma 👋</div>
        <div class="page-subtitle">Head of Department · Computer Science · {{dateStr}}</div>
      </div>
      <div class="flex gap-8">
        <button class="btn btn-secondary" (click)="showAddTeacher()">+ Add Teacher</button>
        <button class="btn btn-primary"   (click)="showAddStudent()">+ Add Student</button>
      </div>
    </div>

    <!-- Stats -->
    <div class="grid-4 mb-24">
      <div class="stat-card blue">
        <div class="stat-num">{{data.approvedStudents().length}}</div>
        <div class="stat-label">Total Students</div>
        <div class="stat-icon">👨‍🎓</div>
      </div>
      <div class="stat-card green">
        <div class="stat-num">{{data.approvedTeachers().length}}</div>
        <div class="stat-label">Total Teachers</div>
        <div class="stat-icon">👨‍🏫</div>
      </div>
      <div class="stat-card red">
        <div class="stat-num">{{data.totalPending()}}</div>
        <div class="stat-label">Pending Approvals</div>
        <div class="stat-icon">⏳</div>
      </div>
      <div class="stat-card gold">
        <div class="stat-num">{{data.announcements().length}}</div>
        <div class="stat-label">Announcements</div>
        <div class="stat-icon">📢</div>
      </div>
    </div>

    <div class="grid-2 mb-24">
      <!-- Pending -->
      <div class="card">
        <div class="card-title">⏳ Pending Approvals</div>
        <div class="alert alert-warning" *ngIf="data.pendingStudents().length > 0">
          {{data.pendingStudents().length}} student registrations await approval
        </div>
        <div class="alert alert-info" *ngIf="data.pendingTeachers().length > 0">
          {{data.pendingTeachers().length}} teacher applications await approval
        </div>
        <div class="alert alert-warning" *ngIf="data.pendingSalary().length > 0">
          {{data.pendingSalary().length}} salary submissions need review
        </div>
        <div class="alert alert-info" *ngIf="data.pendingTT().length > 0">
          {{data.pendingTT().length}} timetable entries need approval
        </div>
        <div class="alert alert-success" *ngIf="data.totalPending() === 0">
          ✅ All approvals are up to date!
        </div>
        <a routerLink="/hod/admissions" class="btn btn-primary btn-sm mt-8">View All Approvals</a>
      </div>

      <!-- Class Distribution -->
      <div class="card">
        <div class="card-title">📊 Class Distribution</div>
        <div *ngFor="let cls of classList" style="margin-bottom:12px">
          <div class="flex flex-center justify-between mb-4">
            <span style="font-size:13px">{{cls}}</span>
            <span class="text-sm text-muted">{{countClass(cls)}} students</span>
          </div>
          <div class="progress">
            <div class="progress-bar" [style.width]="classPercent(cls)+'%'" style="background:var(--highlight)"></div>
          </div>
        </div>
        <a routerLink="/hod/students" class="btn btn-secondary btn-sm mt-8">View Students</a>
      </div>
    </div>

    <!-- Announcements -->
    <div class="card">
      <div class="card-title flex justify-between">
        <span>📅 Recent Announcements</span>
        <button class="btn btn-sm btn-primary" (click)="showAddAnnouncement()">+ New</button>
      </div>
      <div *ngFor="let an of data.announcements().slice(0,3)" class="ann-card">
        <div class="ann-header">
          <div class="ann-avatar" [style.background]="avatarColor(an.fromName)+'22'" [style.color]="roleColor(an.role)">
            {{initials(an.fromName)}}
          </div>
          <div>
            <div class="ann-author">{{an.fromName}} <span *ngIf="an.pinned">📌</span></div>
            <div class="ann-time">{{an.role.toUpperCase()}} · To: {{an.to}} · {{an.date}}</div>
          </div>
        </div>
        <div class="ann-title">{{an.title}}</div>
        <div class="ann-body">{{an.body}}</div>
      </div>
    </div>

    <!-- ADD STUDENT MODAL -->
    <div class="modal-overlay" *ngIf="showStudentModal()" (click)="closeModals()">
      <div class="modal" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <div class="modal-title">+ Add Student</div>
          <button class="modal-close" (click)="closeModals()">✕</button>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Roll Number</label><input [(ngModel)]="ns.rollNo" placeholder="MCA2024010" /></div>
          <div class="form-group"><label>Full Name</label><input [(ngModel)]="ns.name" placeholder="Student Name" /></div>
        </div>
        <div class="form-row-3">
          <div class="form-group"><label>Class</label>
            <select [(ngModel)]="ns.class"><option *ngFor="let c of classes" [value]="c">{{c}}</option></select>
          </div>
          <div class="form-group"><label>Section</label>
            <select [(ngModel)]="ns.section"><option value="A">A</option><option value="B">B</option><option value="C">C</option></select>
          </div>
          <div class="form-group"><label>Session</label>
            <select [(ngModel)]="ns.session"><option *ngFor="let s of sessions" [value]="s">{{s}}</option></select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Mobile Number</label><input [(ngModel)]="ns.phone" placeholder="9876543210" /></div>
          <div class="form-group"><label>Assign Teacher</label>
            <select [(ngModel)]="ns.teacherId">
              <option value="">None</option>
              <option *ngFor="let t of data.approvedTeachers()" [value]="t.id">{{t.name}}</option>
            </select>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" (click)="closeModals()">Cancel</button>
          <button class="btn btn-primary" (click)="addStudent()">Add Student</button>
        </div>
      </div>
    </div>

    <!-- ADD TEACHER MODAL -->
    <div class="modal-overlay" *ngIf="showTeacherModal()" (click)="closeModals()">
      <div class="modal" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <div class="modal-title">+ Add Teacher</div>
          <button class="modal-close" (click)="closeModals()">✕</button>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Full Name</label><input [(ngModel)]="nt.name" placeholder="Prof. Name" /></div>
          <div class="form-group"><label>Employee ID</label><input [(ngModel)]="nt.empId" placeholder="EMP105" /></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Email</label><input [(ngModel)]="nt.email" type="email" placeholder="teacher@school.com" /></div>
          <div class="form-group"><label>Phone</label><input [(ngModel)]="nt.phone" placeholder="9876543210" /></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Type</label>
            <select [(ngModel)]="nt.type" (change)="onTypeChange()">
              <option value="full">Full-Time</option><option value="part">Part-Time</option>
            </select>
          </div>
          <div class="form-group"><label>Daily Salary (₹)</label><input [(ngModel)]="nt.salary" type="number" /></div>
        </div>
        <div class="form-group"><label>Subjects (Ctrl+click to multi-select)</label>
          <select multiple style="height:100px" (change)="onSubjectSelect($event)">
            <option *ngFor="let s of subjectList" [value]="s">{{s}}</option>
          </select>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" (click)="closeModals()">Cancel</button>
          <button class="btn btn-primary" (click)="addTeacher()">Add Teacher</button>
        </div>
      </div>
    </div>

    <!-- ADD ANNOUNCEMENT MODAL -->
    <div class="modal-overlay" *ngIf="showAnnModal()" (click)="closeModals()">
      <div class="modal" (click)="$event.stopPropagation()">
        <div class="modal-header">
          <div class="modal-title">📢 New Announcement</div>
          <button class="modal-close" (click)="closeModals()">✕</button>
        </div>
        <div class="form-group"><label>Title</label><input [(ngModel)]="na.title" placeholder="Announcement title" /></div>
        <div class="form-group"><label>Message</label><textarea [(ngModel)]="na.body" placeholder="Write your announcement..."></textarea></div>
        <div class="form-row">
          <div class="form-group"><label>Target Audience</label>
            <select [(ngModel)]="na.to">
              <option *ngFor="let t of annTargets" [value]="t">{{t}}</option>
            </select>
          </div>
          <div class="form-group"><label>Pin Announcement</label>
            <select [(ngModel)]="na.pinned">
              <option [ngValue]="false">No</option><option [ngValue]="true">Yes</option>
            </select>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" (click)="closeModals()">Cancel</button>
          <button class="btn btn-primary" (click)="addAnnouncement()">Post Announcement</button>
        </div>
      </div>
    </div>
  `
})
export class HodDashboardComponent {
  initials = initials;
  avatarColor = avatarColor;
  classList = ['MCA', 'BCA', 'BSc CS'];
  classes = CLASSES;
  sessions = SESSIONS;
  subjectList = SUBJECTS;
  annTargets = ['all', 'teachers', 'students', 'MCA-A', 'MCA-B', 'BCA-A'];
  dateStr = new Date().toLocaleDateString('en-IN', { weekday:'long', day:'numeric', month:'long', year:'numeric' });

  showStudentModal = signal(false);
  showTeacherModal = signal(false);
  showAnnModal     = signal(false);

  ns: any = { rollNo:'', name:'', class:'MCA', section:'A', session:'2024-25', teacherId:'', phone:'', status:'approved' };
  nt: any = { name:'', empId:'', email:'', phone:'', dept:'Computer Science', type:'full', salary:3200, subjects:[], status:'approved' };
  na: any = { title:'', body:'', to:'all', pinned:false };

  constructor(public data: DataService, public auth: AuthService) {}

  countClass(cls: string) { return this.data.approvedStudents().filter(s => s.class === cls).length; }
  classPercent(cls: string) {
    const total = this.data.approvedStudents().length;
    return total > 0 ? Math.round(this.countClass(cls) / total * 100) : 0;
  }
  roleColor(role: string) { return role==='hod' ? 'var(--highlight)' : role==='teacher' ? 'var(--info)' : 'var(--success)'; }

  showAddStudent()    { this.ns = { rollNo:'', name:'', class:'MCA', section:'A', session:'2024-25', teacherId:'', phone:'', status:'approved' }; this.showStudentModal.set(true); }
  showAddTeacher()    { this.nt = { name:'', empId:'', email:'', phone:'', dept:'Computer Science', type:'full', salary:3200, subjects:[], status:'approved' }; this.showTeacherModal.set(true); }
  showAddAnnouncement(){ this.na = { title:'', body:'', to:'all', pinned:false }; this.showAnnModal.set(true); }
  closeModals()       { this.showStudentModal.set(false); this.showTeacherModal.set(false); this.showAnnModal.set(false); }

  onTypeChange() { this.nt.salary = this.nt.type === 'full' ? 3200 : 1800; }

  onSubjectSelect(e: Event) {
    const sel = e.target as HTMLSelectElement;
    this.nt.subjects = Array.from(sel.selectedOptions).map(o => o.value);
  }

  addStudent() {
    if (!this.ns.rollNo || !this.ns.name) { alert('Roll No and Name are required'); return; }
    this.data.addStudent(this.ns); this.closeModals();
  }
  addTeacher() {
    if (!this.nt.name || !this.nt.empId) { alert('Name and Emp ID are required'); return; }
    this.data.addTeacher(this.nt); this.closeModals();
  }
  addAnnouncement() {
    if (!this.na.title || !this.na.body) { alert('Title and message required'); return; }
    const u = this.auth.currentUser()!;
    this.data.addAnnouncement({ ...this.na, from: u.id, fromName: u.name, role: u.role, date: nowStr() });
    this.closeModals();
  }
}
