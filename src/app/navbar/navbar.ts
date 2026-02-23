import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { CurrentuserService } from '../services/current-user.service';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  private readonly currentUserService = inject(CurrentuserService);
  username = '';
  ngOnInit(): void {
    this.currentUserService.getCurrentUser().subscribe({
      next: (data) => {
        console.log('current user:', data.username);
        console.log("befor",this.username);
        this.username = data.username;
        console.log("after",this.username);
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
}
