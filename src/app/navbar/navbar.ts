import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { UserProfileService } from '../services/user-profile.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
private userProfileService = inject(UserProfileService);

  userProfile = toSignal(
    this.userProfileService.getUserProfile(),
    {
      initialValue: null,
    }
  );
}

