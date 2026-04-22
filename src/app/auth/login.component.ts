// src/app/auth/login.component.ts
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../shared/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-page">
      <div class="login-card">
        <div class="login-brand">
          <div class="login-icon">🎓</div>
          <div class="login-title">Smart Classroom</div>
          <div class="login-sub">Timetable Scheduler Pro</div>
        </div>

        <div class="form-group">
          <label>Select Role</label>
          <div class="role-selector">
            <button *ngFor="let r of roles" class="role-btn" [class.active]="role === r.key" (click)="selectRole(r.key)">
              {{r.icon}} {{r.label}}
            </button>
          </div>
        </div>

        <div class="form-group">
          <label>Email / Roll Number</label>
          <input type="email" [(ngModel)]="email" placeholder="Enter email or roll number" />
        </div>

        <div class="form-group">
          <label>Password</label>
          <input type="password" [(ngModel)]="pass" placeholder="Enter password" (keyup.enter)="doLogin()" />
        </div>

        <div class="alert alert-danger" *ngIf="error()">{{error()}}</div>

        <button class="btn btn-primary btn-lg w-full" (click)="doLogin()">🔐 Login</button>

        <div class="demo-box">
          <strong>Demo Credentials</strong>
          <div>HOD &nbsp;&nbsp;&nbsp;&nbsp;: hod&#64;gmail.com / 1234</div>
          <div>Teacher : anjali&#64;school.com / teacher123</div>
          <div>Student : MCA2024001 / MCA2024001</div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .login-page {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: radial-gradient(ellipse at 30% 20%, rgba(233,69,96,.08), transparent 60%),
                  radial-gradient(ellipse at 70% 80%, rgba(0,180,216,.06), transparent 60%),
                  var(--bg);
    }
    .login-card {
      background: var(--surface);
      border: 1px solid var(--border2);
      border-radius: 20px;
      padding: 40px;
      width: 440px;
      max-width: 95vw;
      box-shadow: 0 20px 60px rgba(0,0,0,.5);
    }
    .login-brand { text-align: center; margin-bottom: 32px; }
    .login-icon  { width: 64px; height: 64px; background: linear-gradient(135deg, var(--highlight), var(--purple)); border-radius: 18px; display: flex; align-items: center; justify-content: center; font-size: 30px; margin: 0 auto 12px; }
    .login-title { font-size: 22px; font-weight: 700; color: var(--text); }
    .login-sub   { font-size: 13px; color: var(--text2); margin-top: 4px; }
    .role-selector { display: flex; gap: 8px; margin-top: 8px; }
    .role-btn {
      flex: 1; padding: 10px; border-radius: 10px; border: 1px solid var(--border);
      background: var(--surface2); color: var(--text2); cursor: pointer; font-size: 12px;
      font-weight: 600; transition: all .2s; font-family: 'Sora', sans-serif;
    }
    .role-btn.active { border-color: var(--highlight); background: rgba(233,69,96,.1); color: var(--highlight); }
    .demo-box {
      margin-top: 20px; padding: 14px; background: var(--surface2);
      border-radius: var(--radius2); font-size: 12px; color: var(--text2);
      strong { display: block; color: var(--text); margin-bottom: 6px; }
      div { margin-top: 4px; font-family: 'JetBrains Mono', monospace; }
    }
  `]
})
export class LoginComponent {
  role = 'hod';
  email = 'hod@gmail.com';
  pass  = '1234';
  error = signal('');

  roles = [
    { key: 'hod',     icon: '👔', label: 'HOD' },
    { key: 'teacher', icon: '👨‍🏫', label: 'Teacher' },
    { key: 'student', icon: '👨‍🎓', label: 'Student' },
  ];

  constructor(private auth: AuthService) {}

  selectRole(r: string) {
    this.role = r;
    if (r === 'hod') { this.email = 'hod@gmail.com'; this.pass = '1234'; }
    else if (r === 'teacher') { this.email = 'anjali@school.com'; this.pass = 'teacher123'; }
    else { this.email = 'MCA2024001'; this.pass = 'MCA2024001'; }
    this.error.set('');
  }

  doLogin() {
    const err = this.auth.login(this.email, this.pass, this.role);
    this.error.set(err ?? '');
  }
}
