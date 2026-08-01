import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Taskservice } from '../services/taskservice';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-task-list',
  standalone: false,
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskList implements OnInit {
  tasks: any[] = [];
  filteredTasks: any[] = [];
  isLoading: boolean = false;

  searchQuery: string = '';
  selectedStatus: string = 'ALL';
  selectedPriority: string = 'ALL';

  constructor(
    private taskService: Taskservice,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.fetchTasks();
  }

  fetchTasks(): void {
    this.isLoading = true;
    
    const userId = localStorage.getItem('userId') || localStorage.getItem('userid') || '';

    this.taskService.gettaskname(userId).subscribe({
      next: (data: any) => {
        this.tasks = Array.isArray(data) ? data : (data.tasks || []);
        this.applyFilters();
        this.isLoading = false;
      },
      error: (err:any) => {
        console.error('Error fetching tasks:', err);
        this.isLoading = false;
      }
    });
  }

  applyFilters(): void {
    this.filteredTasks = this.tasks.filter(task => {
      const matchesSearch = !this.searchQuery.trim() || 
        task.title?.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        task.description?.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        task.category?.toLowerCase().includes(this.searchQuery.toLowerCase());

      const matchesStatus = this.selectedStatus === 'ALL' ||
       task.status?.toLowerCase() === this.selectedStatus.toLocaleLowerCase();

      const matchesPriority = this.selectedPriority === 'ALL' || 
      task.priority?.toLowerCase() === this.selectedPriority.toLocaleLowerCase();

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }

  navigateToNewTask(): void {
    this.router.navigate(['/addtask']);
  }

  editTask(id: string): void {
    this.router.navigate(['/addtask', id]);
  }
  deleteTask(id: string): void {

  Swal.fire({
    title: 'Delete Task?',
    text: 'Are you sure you want to delete this task?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Yes, delete it!',
    cancelButtonText: 'Cancel',
    confirmButtonColor: '#d33'
  }).then((result) => {

    if (result.isConfirmed) {

      this.taskService.deleteTask(id).subscribe({

        next: () => {

          Swal.fire({
            icon: 'success',
            title: 'Deleted!',
            text: 'Task deleted successfully.',
            timer: 1500,
            showConfirmButton: false
          });

          this.tasks = this.tasks.filter(task => task._id !== id);
          this.applyFilters();
        },

        error: (err) => {

          console.error(err);

          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Failed to delete task.'
          });

        }

      });

    }

  });

}
}