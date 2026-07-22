import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FullCalendarModule } from '@fullcalendar/angular';
import { AppRoutingModule } from './app-routing-module';
import { RouterModule } from '@angular/router';
import { App } from './app';
import { Sidebar } from './sidebar/sidebar';
import { Calendar } from './calendar/calendar';
import { Navbar } from './navbar/navbar';

@NgModule({
  declarations: [App, Sidebar, Calendar, Navbar],
  imports: [BrowserModule, FullCalendarModule, AppRoutingModule,RouterModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
