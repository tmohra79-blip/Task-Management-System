import { Component, OnInit, ViewEncapsulation, ChangeDetectorRef } from '@angular/core';
import { CalendarOptions } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import { Taskservice } from '../services/taskservice';
import interactionPlungin from '@fullcalendar/interaction';
import {Router} from'@angular/router';
import Swal from 'sweetalert2';
declare var bootstrap: any;

@Component({
  selector: 'app-calendar',
  standalone: false,
  templateUrl: './calendar.html',
  styleUrl: './calendar.scss',
  encapsulation: ViewEncapsulation.None
})
export class Calendar implements OnInit {
  selectedTask: any = null;
  totalTasks = 0;
  doneTasks = 0;
  inProgressTasks = 0;
  todoTasks = 0;

  constructor(private taskservice: Taskservice, private cdr: ChangeDetectorRef,private router:Router) {}

  calendarOptions: CalendarOptions = {
    plugins: [dayGridPlugin,interactionPlungin],
    initialView: 'dayGridMonth',
    editable: true,
  eventDrop: this.handleEventDrop.bind(this),
    headerToolbar: {
      left: 'prev,next',
      center: 'title',
      right: 'today'
    },
    
    events: [],
    dateClick: (info) => {
  this.router.navigate(['/addtask'], {
    queryParams: {
      date: info.dateStr
    }
  });
},
    eventClick: (info) => {
       
  this.selectedTask = info.event.extendedProps['task'];
  this.cdr.detectChanges();

  const modal = new bootstrap.Modal(
    document.getElementById('taskModal')
  );

  modal.show();

}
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
        id:task._id,      
        title: task.title,
        date: new Date(task.deadline).toISOString().split('T')[0],
        color:
          task.priority === 'High'
            ? '#dc3545'
            : task.priority === 'Medium'
            ? '#ffc107'
            : '#198754',
         extendedProps: {
    task: task
  }
}));
        console.log(events);
        this.totalTasks = tasks.length;

this.doneTasks = tasks.filter(
  task => task.status === 'done'
).length;

this.inProgressTasks = tasks.filter(
  task => task.status === 'in progress'
).length;

this.todoTasks = tasks.filter(
  task => task.status === 'to do'
).length;
this.checkUpcomingTasks(tasks);
        this.calendarOptions = {
          ...this.calendarOptions,
          events
        };

        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
  editTask(id: string) {
  this.router.navigate(['/addtask', id]);
}
checkUpcomingTasks(tasks: any[]) {

  const today = new Date();

  today.setHours(0,0,0,0);

  tasks.forEach(task => {

    const deadline = new Date(task.deadline);

    deadline.setHours(0,0,0,0);

    const diff =
      (deadline.getTime() - today.getTime()) /
      (1000 * 60 * 60 * 24);

    if (diff === 0) {

      Swal.fire({
        toast: true,
        position: 'top-end',
        icon: 'warning',
        title: `${task.title} is due today!`,
        timer: 2500,
        showConfirmButton: false
      });

    }

    else if (diff === 1) {

      Swal.fire({
        toast: true,
        position: 'top-end',
        icon: 'info',
        title: `${task.title} is due tomorrow.`,
        timer: 2500,
        showConfirmButton: false
      });

    }

  });

}
handleEventDrop(info: any): void {

  const taskId = info.event.id;

  const newDeadline = info.event.startStr;

  this.taskservice.updateDeadline(taskId, newDeadline).subscribe({

    next: () => {

  info.event.setExtendedProp('task', {
    ...info.event.extendedProps['task'],
    deadline: newDeadline
  });

  Swal.fire({
    toast: true,
    position: 'top-end',
    icon: 'success',
    title: 'Task moved successfully',
    showConfirmButton: false,
    timer: 1500
  });

},
    

    error: (err) => {

      console.error(err);

      info.revert();

    }

  });

}
}
