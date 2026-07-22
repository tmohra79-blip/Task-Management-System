import { Component } from '@angular/core';
import { FormGroup,FormControl, Validators } from '@angular/forms';
import { AuthService } from '../services/auth';
// import { Route } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  constructor(
    private authService: AuthService,
    // private router:Route
  ){}
  loginForm =new FormGroup({
    email:new FormControl('', [
      Validators.required,
      Validators.email
    ]),
    password:new FormControl('' , [
      Validators.required,
     Validators.minLength(3)
    ])

  });
  login(){
    if(this.loginForm.invalid){
      this.loginForm.markAllAsTouched()
      return
    }
    this.authService.login(this.loginForm.value)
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
}
