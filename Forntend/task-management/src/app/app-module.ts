import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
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

@NgModule({
  declarations: [App, Login, Register, DashboardHeader, Calendar, Sidebar, Navbar, Addtask],

  imports: [
    BrowserModule,
    AppRoutingModule,
    RouterModule,
    ReactiveFormsModule,
    HttpClientModule,
    FullCalendarModule,
  ],

  providers: [provideBrowserGlobalErrorListeners()],

  bootstrap: [App],
})
export class AppModule {}
