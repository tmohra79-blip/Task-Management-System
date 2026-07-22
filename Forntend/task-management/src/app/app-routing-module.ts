import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {Login} from './login/login';
import {Register} from './register/register';
import { DashboardHeader } from './dashboard-header/dashboard-header';
import { authGuard } from './auth-guard';
const routes: Routes = [

    {
    path:'',
    redirectTo:'login',
    pathMatch:'full'
  },
 
  {
    path:'login',
    component:Login
  },
  {
    path:'register',
    component:Register
  },
   {
    path:'dashboard',
    component:DashboardHeader,
    canActivate:[authGuard]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
