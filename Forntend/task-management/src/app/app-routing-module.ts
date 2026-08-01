import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {Login} from './login/login';
import {Register} from './register/register';
import { DashboardHeader } from './dashboard-header/dashboard-header';
import { authGuard } from './auth-guard';
import { Calendar } from './calendar/calendar';
import { Addtask } from './addtask/addtask';
import { TaskList } from './task-list/task-list';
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
   },
   {
    path:'calendar',
    component:Calendar,
     canActivate:[authGuard]
  },
  {
    path:'addtask',
    component:Addtask,
     canActivate:[authGuard]
  },
  {
    path:'addtask/:id',
    component:Addtask,
     canActivate:[authGuard]
  },
  {
    path:'tasks',
    component:TaskList,
    canActivate: [authGuard]
  },
  {
  path: '**',
  redirectTo: 'login'
}
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
