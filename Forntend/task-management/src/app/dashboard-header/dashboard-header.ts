import { Component,OnInit } from '@angular/core';
import { jwtDecode } from 'jwt-decode';
import { Taskservice } from '../services/taskservice';
import { ChangeDetectorRef } from '@angular/core';
import { Chart } from 'chart.js/auto';
import { Router } from '@angular/router';
@Component({
  selector: 'app-dashboard-header',
  standalone: false,
  templateUrl: './dashboard-header.html',
  styleUrl: './dashboard-header.scss',
})
export class DashboardHeader implements OnInit {
  userName: string = 'User';
  loginDate: Date = new Date(); 
  tasks: any[] = [];
  recentTasks: any[] = [];
  chart: any;
  isDark = false;
 

  totalTasks = 0;
  doneTasks = 0;
  inProgressTasks = 0;
  todoTasks = 0;
  completionPercentage = 0;
  inProgressPercentage = 0;
  todoPercentage = 0;
  
  constructor(private taskservice: Taskservice, private cdr: ChangeDetectorRef,private router: Router) {}

  ngOnInit(): void {
    this.extractUserFromToken();
    this.loadTasks();
    this.isDark = localStorage.getItem('theme') === 'dark';

if (this.isDark) {
  document.body.classList.add('dark-mode');
}
  }

  extractUserFromToken() {
  const token = localStorage.getItem('token');

  if (token) {
    try {
      const decoded: any = jwtDecode(token);

      console.log(decoded);

      this.userName = decoded.name || 'User';

    } catch (error) {
      console.error('Error decoding token', error);
    }
  }
}
loadTasks() {

  const userId = localStorage.getItem('userId');

  if (!userId) {
    return;
  }

  this.taskservice.gettaskname(userId).subscribe({

   next: (tasks: any[]) => {

  console.log(tasks);

  this.tasks = tasks;
  this.recentTasks = this.tasks.slice(0, 5);
  this.totalTasks = this.tasks.length;

  this.doneTasks = this.tasks.filter(
    task => task.status.trim().toLowerCase() === 'done'
  ).length;

  this.inProgressTasks = this.tasks.filter(
    task => task.status.trim().toLowerCase() === 'in progress'
  ).length;

  this.todoTasks = this.tasks.filter(
    task => task.status.trim().toLowerCase() === 'to do'
  ).length;
  this.completionPercentage =
  this.totalTasks > 0
    ? Math.round((this.doneTasks / this.totalTasks) * 100)
    : 0;
    this.inProgressPercentage =
  this.totalTasks > 0
    ? Math.round((this.inProgressTasks / this.totalTasks) * 100)
    : 0;

this.todoPercentage =
  this.totalTasks > 0
    ? Math.round((this.todoTasks / this.totalTasks) * 100)
    : 0;
  this.createChart();
  
this.cdr.detectChanges();
setTimeout(() => {
  this.createChart();
});
  
  

},

    error: err => console.log(err)

  });

}
createChart() {

const canvas = document.getElementById('tasksChart') as HTMLCanvasElement;

if (!canvas) {
  return;
}

if (this.chart) {
  this.chart.destroy();
}
const completionPercentage = this.completionPercentage;

this.chart = new Chart(canvas, {

    type: "doughnut",

    data: {

      labels: ["Done", "In Progress", "To Do"],

      datasets: [

        {

          data: [

            this.doneTasks,
            this.inProgressTasks,
            this.todoTasks

          ],

          backgroundColor: [

            "#198754",
            "#ffc107",
            "#6c757d"

          ]

        }

      ]

    },
    plugins: [
  {
    id: 'centerText',
    beforeDraw(chart) {
      const { width, height, ctx } = chart;

      ctx.save();
      ctx.font = 'bold 24px Arial';
      ctx.fillStyle = '#1E3A5F';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

    const centerX = chart.getDatasetMeta(0).data[0].x;
const centerY = chart.getDatasetMeta(0).data[0].y;

ctx.fillText(
  completionPercentage + '%',
  centerX,
  centerY
);
      ctx.restore();
    }
  }
],

    options: {

      responsive: true,

       cutout: '70%',

      plugins: {

        legend: {

          position: "bottom"

        }

      }

    }

  });

}
editTask(id: string) {
  this.router.navigate(['/addtask', id]);
}
toggleTheme() {

  this.isDark = !this.isDark;

  if (this.isDark) {

    document.body.classList.add('dark-mode');
    localStorage.setItem('theme', 'dark');

  } else {

    document.body.classList.remove('dark-mode');
    localStorage.setItem('theme', 'light');

  }

}
 
}
