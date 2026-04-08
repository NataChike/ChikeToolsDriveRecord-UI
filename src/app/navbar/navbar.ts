import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CurrentuserService } from '../services/current-user.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { CurrentUserRes } from '../models/current-user/current-user-res.model';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private readonly currentUserService = inject(CurrentuserService);

  user = toSignal<CurrentUserRes | null>(
    this.currentUserService.getCurrentUser(),
    {
      initialValue: null
    }
  );
}

