import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {Login} from './login/login';
import { Calendar } from './calendar/calendar';
const routes: Routes = [
  {
    path:'',
    component:Login
  },
  {
    path:'calendar',
    component:Calendar
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
