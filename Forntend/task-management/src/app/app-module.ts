import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';

import { Login } from './login/login';
import { Register } from './register/register';
import { DashboardHeader } from './dashboard-header/dashboard-header';

import { Calendar } from './calendar/calendar';
import { Sidebar } from './sidebar/sidebar';
import { Navbar } from './navbar/navbar';

import { FullCalendarModule } from '@fullcalendar/angular';
import { Addtask } from './addtask/addtask';
import { TaskList } from './task-list/task-list';
import { BaseChartDirective } from 'ng2-charts';

@NgModule({
  declarations: [App, Login, Register, DashboardHeader, Calendar, Sidebar, Navbar, Addtask,TaskList],

  imports: [
    BrowserModule,
    CommonModule, 
    FormsModule, 
    AppRoutingModule,
    RouterModule,
    ReactiveFormsModule,
    HttpClientModule,
    FullCalendarModule,
    BaseChartDirective,
  ],

  providers: [provideBrowserGlobalErrorListeners()],

  bootstrap: [App],
})
export class AppModule {}
