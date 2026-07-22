import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
<<<<<<< HEAD
import { ReactiveFormsModule } from '@angular/forms';
=======
>>>>>>> c24b2f2d148d0a3db705ff56042214da686f62f3
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';

import { FullCalendarModule } from '@fullcalendar/angular';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Login } from './login/login';
<<<<<<< HEAD
import { Register } from './register/register';
import { DashboardHeader } from './dashboard-header/dashboard-header';

@NgModule({
  declarations: [App, Login, Register, DashboardHeader],
  imports: [BrowserModule, AppRoutingModule, ReactiveFormsModule, HttpClientModule],
=======
import { Calendar } from './calendar/calendar';
import { Sidebar } from './sidebar/sidebar';
import { Navbar } from './navbar/navbar';

@NgModule({
  declarations: [
    App,
    Login,
    Calendar,
    Sidebar,
    Navbar
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    RouterModule,
    ReactiveFormsModule,
    HttpClientModule,
    FullCalendarModule
  ],
>>>>>>> c24b2f2d148d0a3db705ff56042214da686f62f3
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
