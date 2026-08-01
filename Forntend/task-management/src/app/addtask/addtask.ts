import { Component, OnInit } from '@angular/core';
import { Task } from '../models/task';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Taskservice } from '../services/taskservice';
import { Router, ActivatedRoute } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-addtask',
  standalone: false,
  templateUrl: './addtask.html',
  styleUrl: './addtask.scss',
})
export class Addtask implements OnInit {

  newtaskform: FormGroup;
  taskId: string | null = null;
  isLoading = false;

  constructor(
    private fb: FormBuilder,
    private taskservice: Taskservice,
    private router: Router,
    private route: ActivatedRoute
  ) {

    this.newtaskform = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(2)]],
      description: [''],
      priority: ['', Validators.required],
      deadline: ['', Validators.required],
      status: ['', Validators.required],
      category: ['', Validators.required],
      userid: ['']
    });

  }

  ngOnInit(): void {

    
    this.taskId = this.route.snapshot.paramMap.get('id');

    if (this.taskId) {

      this.taskservice.getTaskById(this.taskId).subscribe({

        next: (task) => {

          const formattedTask = {
            ...task,
            deadline: task.deadline
              ? new Date(task.deadline).toISOString().split('T')[0]
              : ''
          };

          this.newtaskform.patchValue(formattedTask);

        },

        error: (err) => {
          console.log(err);
        }

      });

    }

    
    this.route.queryParams.subscribe(params => {

      if (params['date'] && !this.taskId) {

        this.newtaskform.patchValue({
          deadline: params['date']
        });

      }

    });

  }

  addtask() {

    if (!this.newtaskform.valid) {
      return;
    }
     this.isLoading = true;

    if (this.taskId && this.newtaskform.pristine) {
      Swal.fire({
  icon: 'info',
  title: 'No changes',
  text: 'You did not modify anything.'
});
      return;
    }

    const task: Task = {
      ...this.newtaskform.value,
      userid: localStorage.getItem('userId')!
    };

   
    if (this.taskId) {

      this.taskservice.updateTask(this.taskId, task).subscribe({
next: (res) => {

  this.isLoading = false;

  Swal.fire({
    toast: true,
    position: 'top-end',
    icon: 'success',
    title: 'Task updated successfully',
    showConfirmButton: false,
    timer: 2000
  });

  this.router.navigate(['/tasks']);
},

       error: (err) => {

  this.isLoading = false;

  console.log(err);

  Swal.fire({
    icon: 'error',
    title: 'Error',
    text: 'Something went wrong.'
  });

}

      });

    }

    
    else {

      this.taskservice.createtask(task).subscribe({

        next: (res) => {
          console.log(res);
          Swal.fire({
  toast: true,
  position: 'top-end',
  icon: 'success',
  title: 'Task created successfully',
  showConfirmButton: false,
  timer: 2000,
  timerProgressBar: true
});
          this.router.navigate(['/tasks']);
        },

        error: (err) => {
          console.log(err);
        }

      });

    }

  }

}