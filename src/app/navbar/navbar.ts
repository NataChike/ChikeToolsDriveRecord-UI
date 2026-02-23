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
  private readonly currentUserService = inject(CurrentuserService);
  // user = toSignal<CurrentUser>(
  //   this.currentUserService.getCurrentUser(),
  //   {

  //   }
  // );
  user = toSignal(
    this.currentUserService.getCurrentUser(),
    {
      initialValue: { username: '名無し' },
    }
  );
}

