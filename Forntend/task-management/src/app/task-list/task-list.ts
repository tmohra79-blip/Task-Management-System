import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Taskservice } from '../services/taskservice';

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

      const matchesStatus = this.selectedStatus === 'ALL' || task.status === this.selectedStatus;

      const matchesPriority = this.selectedPriority === 'ALL' || task.priority === this.selectedPriority;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }

  navigateToNewTask(): void {
    this.router.navigate(['/add-task']);
  }

  editTask(id: string): void {
    this.router.navigate(['/add-task', id]);
  }
}