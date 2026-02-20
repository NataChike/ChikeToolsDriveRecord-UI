import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CurrentuserService } from '../services/current-user.service';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private readonly currentUserService = inject(CurrentuserService);
  userName = '';
  ngOnInit(): void {
    this.currentUserService.getCurrentUser().subscribe({
      next: (data) => {
        this.userName = data;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
}
