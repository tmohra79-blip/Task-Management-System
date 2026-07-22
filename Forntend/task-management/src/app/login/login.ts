import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { AuthService } from '../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  loginForm = new FormGroup({
    name: new FormControl(''),
    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),
    password: new FormControl('', [
      Validators.required,
      Validators.minLength(3)
    ])
  });

  isLogin = true;
  successMessage = '';
  errorMessage = '';

  login() {
      console.log('Login button clicked');
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.authService.login(this.loginForm.value)
      .subscribe({
        next: (res: any) => {
          console.log('SUCCESS', res);

          localStorage.setItem('token', res.token);

          console.log(
            'Token in storage:',
            localStorage.getItem('token')
          );

          this.router.navigate(['/dashboard']);
        },

        error: (err) => {
          console.log(err.error.msg);
        }
      });
  }

  register() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.authService.register(this.loginForm.value)
      .subscribe({
        next: (res: any) => {
          console.log('REGISTER SUCCESS', res);

          this.successMessage = 'Registered Successfully!';
          this.isLogin = true;

          this.loginForm.patchValue({
            name: '',
            password: ''
          });

          setTimeout(() => {
            this.successMessage = '';
            this.isLogin = true;
          }, 1500);
        },

        error: (err) => {
          console.log(err);
          console.log(err.error);
          console.log(err.error.msg);

          this.errorMessage = err.error.msg;

          setTimeout(() => {
            this.errorMessage = '';
          }, 2000);
        }
      });
    .subscribe({
      next:(res:any)=>{
        console.log("SUCCESS",res)
        localStorage.setItem(
          'token',
          res.token
        )
        localStorage.setItem('userId', res.userId)
        console.log("Token in storage:", localStorage.getItem('token'));
        // this.router.navigate(['/dashboard'])

      },
      error:(err)=>{
    console.log(err.error.msg)

  }

    })
    console.log(this.loginForm.valid)
  }

  switchMode() {
    this.isLogin = !this.isLogin;

    const nameControl = this.loginForm.get('name');

    if (this.isLogin) {
      nameControl?.clearValidators();
    } else {
      nameControl?.setValidators([Validators.required]);
    }

    nameControl?.updateValueAndValidity();
  }
}