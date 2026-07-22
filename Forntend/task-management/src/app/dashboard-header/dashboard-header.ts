import { Component,OnInit } from '@angular/core';
import { jwtDecode } from 'jwt-decode';
@Component({
  selector: 'app-dashboard-header',
  standalone: false,
  templateUrl: './dashboard-header.html',
  styleUrl: './dashboard-header.scss',
})
export class DashboardHeader implements OnInit {
  userName: string = 'User';
  loginDate: Date = new Date(); 

  ngOnInit(): void {
    this.extractUserFromToken();
  }

  extractUserFromToken() {
  const token = localStorage.getItem('token');

  if (token) {
    try {
      const decoded: any = jwtDecode(token);

      console.log(decoded);

      this.userName = decoded.name || 'User';

    } catch (error) {
      console.error('Error decoding token', error);
    }
  }
}
 
}
