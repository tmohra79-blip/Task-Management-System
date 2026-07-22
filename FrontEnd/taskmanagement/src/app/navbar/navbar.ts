import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { User } from '../models/user';
import { Userservice } from '../Services/userservice';

@Component({
  selector: 'app-navbar',
  standalone: false,
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit{
  sidebarOpen = false;

user !: User
constructor(private userservice: Userservice, private cdr: ChangeDetectorRef) {}

ngOnInit(): void {
  const test = "6a5b25a28fa76bf725248952"
  this.userservice.getuserdata(test).subscribe({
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
  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }
}
