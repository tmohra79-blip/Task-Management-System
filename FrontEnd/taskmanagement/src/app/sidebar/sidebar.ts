import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { User } from '../models/user';
import { Userservice } from '../Services/userservice';

@Component({
  selector: 'app-sidebar',
  standalone: false,
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar implements OnInit {
  user !: User;

  constructor(private userservice: Userservice, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    const test = "6a5b25a28fa76bf725248952"
    this.userservice.getuserdata(test).subscribe({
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
