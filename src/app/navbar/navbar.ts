import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { UserProfileService } from '../services/user-profile.service';
import { SupabaseService } from '../services/supabase.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  private userProfileService = inject(UserProfileService);
  private supabaseService = inject(SupabaseService);
  constructor(
    private router: Router,
  ) { }

  userProfile = toSignal(
    this.userProfileService.getUserProfile(),
    {
      initialValue: null,
    }
  );

  async logout() {

    await this.supabaseService.signOut();

    // aboutページへ戻す
    this.router.navigate(['/about']);
  }
}

