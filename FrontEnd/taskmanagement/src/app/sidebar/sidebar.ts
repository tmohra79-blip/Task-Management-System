import { Component } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  standalone: false,
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  name = 'Alaaa Ayman';

get initials(): string {
  return this.name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase();
}
}
