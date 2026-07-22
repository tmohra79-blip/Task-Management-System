import { Component, OnInit, ViewEncapsulation, ChangeDetectorRef } from '@angular/core';
import { CalendarOptions } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import { Taskservice } from '../services/taskservice';

@Component({
  selector: 'app-calendar',
  standalone: false,
  templateUrl: './calendar.html',
  styleUrl: './calendar.scss',
  encapsulation: ViewEncapsulation.None
})
export class Calendar implements OnInit {

  constructor(private taskservice: Taskservice, private cdr: ChangeDetectorRef) {}

  calendarOptions: CalendarOptions = {
    plugins: [dayGridPlugin],
    initialView: 'dayGridMonth',
    headerToolbar: {
      left: 'prev,next',
      center: 'title',
      right: 'today'
    },
    events: []
  };

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    const userId = localStorage.getItem('userId');

    if (!userId) {
      console.error('No user id found, user is not logged in');
      return;
    }
    this.taskservice.gettaskname(userId).subscribe({
      next: (tasks) => {
        const events = tasks.map(task => ({
          title: task.title,
          start: task.deadline,
          allDay: true
        }));

        this.calendarOptions = {
          ...this.calendarOptions,
          events: events
        };

        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
}
