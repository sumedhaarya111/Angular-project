// src/app/hod/timetable.component.ts
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService, CLASSES, DAYS, PERIODS, PERIOD_TIMES, SUBJECTS } from '../shared/services/data.service';
import { TimetableGridComponent } from '../shared/components/timetable-grid.component';

@Component({
  selector: 'app-timetable',
  standalone: true,
  imports: [CommonModule, FormsModule, TimetableGridComponent],
  template: `
    <div class="page-header">
      <div>
        <div class="page-title">Timetable Management</div>
        <div class="page-subtitle">Create & manage class schedules</div>
      </div>
      <button class="btn btn-primary" (click)="showAdd.set(true)">+ Add Period</button>
    </div>

    <div class="flex gap-8 mb-16">
      <select style="width:150px" [(ngModel)]="cls">
        <option *ngFor="let c of classes" [value]="c">{{c}}</option>
      </select>
      <select style="width:120px" [(ngModel)]="sec">
        <option value="A">Section A</option><option value="B">Section B</option><option value="C">Section C</option>
      </select>
    </div>

    <app-timetable-grid [cls]="cls" [section]="sec" />

    <div class="card mt-16">
      <div class="card-title">All Entries — {{cls}} {{sec}}</div>
      <div class="alert alert-info" *ngIf="entries().length === 0">No timetable entries for this class.</div>
      <div class="table-wrap" *ngIf="entries().length > 0">
        <table>
          <thead><tr><th>Day</th><th>Period</th><th>Time</th><th>Subject</th><th>Teacher</th><th>Room</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            <tr *ngFor="let tt of entries()">
              <td>{{tt.day}}</td><td>{{tt.period}}</td><td>{{tt.time}}</td>
              <td><b>{{tt.subject}}</b></td>
              <td>{{data.getTeacher(tt.teacherId)?.name || '?'}}</td>
              <td>{{data.getRoom(tt.roomId) ? '#'+data.getRoom(tt.roomId)!.number : '?'}}</td>
              <td><span class="badge" [class.badge-success]="tt.approved" [class.badge-warning]="!tt.approved">{{tt.approved ? 'Approved' : 'Pending'}}</span></td>
              <td>
                <div class="flex gap-4">
                  <button class="btn btn-sm btn-success" *ngIf="!tt.approved" (click)="data.approveTT(tt.id)">Approve</button>
                  <button class="btn btn-sm btn-danger" (click)="confirmDelete(tt.id)">Delete</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Add Modal -->
    <div class="modal-overlay" *ngIf="showAdd()" (click)="showAdd.set(false)">
      <div class="modal" (click)="$event.stopPropagation()">
        <div class="modal-header"><div class="modal-title">+ Add Timetable Entry</div><button class="modal-close" (click)="showAdd.set(false)">✕</button></div>
        <div class="form-row">
          <div class="form-group"><label>Class</label><select [(ngModel)]="ne.class"><option *ngFor="let c of classes" [value]="c">{{c}}</option></select></div>
          <div class="form-group"><label>Section</label><select [(ngModel)]="ne.section"><option value="A">A</option><option value="B">B</option><option value="C">C</option></select></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Day</label><select [(ngModel)]="ne.day"><option *ngFor="let d of days" [value]="d">{{d}}</option></select></div>
          <div class="form-group"><label>Period</label>
            <select [(ngModel)]="ne.period" (change)="onPeriodChange()">
              <option *ngFor="let p of periods" [value]="p">Period {{p}} ({{periodTimes[p]}})</option>
            </select>
          </div>
        </div>
        <div class="form-group"><label>Subject</label><select [(ngModel)]="ne.subject"><option *ngFor="let s of subjectList" [value]="s">{{s}}</option></select></div>
        <div class="form-row">
          <div class="form-group"><label>Teacher</label>
            <select [(ngModel)]="ne.teacherId"><option *ngFor="let t of data.approvedTeachers()" [value]="t.id">{{t.name}}</option></select>
          </div>
          <div class="form-group"><label>Room</label>
            <select [(ngModel)]="ne.roomId"><option *ngFor="let r of data.rooms()" [value]="r.id">#{{r.number}} ({{r.type}})</option></select>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-secondary" (click)="showAdd.set(false)">Cancel</button>
          <button class="btn btn-primary" (click)="addEntry()">Submit for Approval</button>
        </div>
      </div>
    </div>
  `
})
export class TimetableComponent {
  cls = 'MCA'; sec = 'A';
  classes = CLASSES; days = DAYS; periods = PERIODS; periodTimes = PERIOD_TIMES; subjectList = SUBJECTS;
  showAdd = signal(false);
  ne: any = { class:'MCA', section:'A', day:'Monday', period:1, time:'9:00-10:00', subject:'Data Structures', teacherId:'', roomId:'', approved:false };

  constructor(public data: DataService) {
    this.ne.teacherId = data.approvedTeachers()[0]?.id || '';
    this.ne.roomId = data.rooms()[0]?.id || '';
  }

  onPeriodChange() { this.ne.time = this.periodTimes[this.ne.period]; }
  entries() { return this.data.timetable().filter(tt => tt.class === this.cls && tt.section === this.sec); }
  confirmDelete(id: string) { if (confirm('Delete this entry?')) this.data.deleteTT(id); }
  addEntry() {
    this.data.addTimetable({ ...this.ne }); this.showAdd.set(false);
    alert('Entry added. Pending HOD approval.');
  }
}
