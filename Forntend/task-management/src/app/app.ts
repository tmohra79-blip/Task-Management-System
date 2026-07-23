import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('task-management');
  isLoggedIn(): boolean {
    const token = localStorage.getItem('token');
    // console.log("TOKEN:", token);

    return !!localStorage.getItem('token');
  }
}
