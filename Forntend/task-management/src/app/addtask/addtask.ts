import { Component } from '@angular/core';
import { Task } from '../models/task';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Taskservice } from '../services/taskservice';
import { Router } from '@angular/router';

@Component({
  selector: 'app-addtask',
  standalone: false,
  templateUrl: './addtask.html',
  styleUrl: './addtask.scss',
})
export class Addtask {
  
  newtaskform: FormGroup;

  constructor(
    private fb: FormBuilder,
    private taskservice: Taskservice,
    private router: Router
  ) {

    this.newtaskform = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(2)]],
      description: [''],
      priority: ['', [Validators.required]],
      deadline: ['', [Validators.required]],
      status: ['', [Validators.required]],
      category: ['', [Validators.required]],
      userid: ['']
    });
  }


  addtask() {

    if (this.newtaskform.valid) {

      const task: Task = {
        ...this.newtaskform.value,
        userid: localStorage.getItem('userid')!
      };


      this.taskservice.createtask(task).subscribe({
        next: (res) => {
          console.log(res);
          alert("task created");
          this.router.navigate(['/tasks']);
        },
        error: (err) => {
          console.log(err);
        }
      });

    }

  }
}
