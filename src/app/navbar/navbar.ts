import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { CurrentuserService } from '../services/current-user.service';

@Component({
  selector: 'app-navbar',
  standalone: true,   
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  private readonly currentUserService = inject(CurrentuserService);
  username = 'aa';
  ngOnInit(): void {
    this.currentUserService.getCurrentUser().subscribe({
      next: (data) => {
        console.log('current user:', data.username);
        this.username = data.username;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
}
