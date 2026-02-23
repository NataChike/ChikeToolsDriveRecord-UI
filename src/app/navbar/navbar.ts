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

  constructor() {
    console.log('Navbar constructor', Math.random());
  }

  ngOnInit(): void {
    console.log('Navbar ngOnInit');
    this.currentUserService.getCurrentUser().subscribe(data => {
      console.log('current user:', data.username);
      this.username = data.username;
    });
  }
}
