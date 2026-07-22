import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { User } from '../models/user';
import { Userservice } from '../services/userservice';

@Component({
  selector: 'app-sidebar',
  standalone: false,
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar implements OnInit {
  user !: User;

  constructor(private userservice: Userservice, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    const userId = localStorage.getItem('userId');
  if (!userId) {
      console.error('No user id found, user is not logged in');
      return;
    }
    this.userservice.getuserdata(userId).subscribe({
      next: (data) => {
        this.user = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log(err);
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
}
