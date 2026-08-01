import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { User } from '../models/user';
import { Userservice } from '../services/userservice';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar implements OnInit {

  sidebarOpen = false;
  user!: User;

  constructor(
    private userservice: Userservice,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    const userId = localStorage.getItem('userId');

    if (!userId) {
      console.error('No user id found, user is not logged in');
      return;
    }

    this.userservice.getuserdata(userId).subscribe({
      next: (data: User) => {
        this.user = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error(err);
      }
    });

  }

  get initials(): string {
    if (!this.user?.name) return '';

    return this.user.name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase();
  }

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

}