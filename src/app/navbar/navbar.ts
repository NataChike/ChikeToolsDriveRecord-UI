import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CurrentUser, CurrentuserService } from '../services/current-user.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,   
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar{
  private readonly currentUserService = inject(CurrentuserService);
  user$: Observable<CurrentUser> =
    this.currentUserService.getCurrentUser();
  }

