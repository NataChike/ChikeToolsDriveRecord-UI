import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CurrentUser, CurrentuserService } from '../services/current-user.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  constructor() {
    console.log("Navbar created");
  }
  private readonly currentUserService = inject(CurrentuserService);

  user = toSignal<CurrentUser | null>(
    this.currentUserService.getCurrentUser(),
    {
      initialValue: null
    }
  );
}

