import { AfterViewInit, Component, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Footer } from './footer/footer';
import { CommonModule } from '@angular/common';
import { AdHeader } from './ad/ad-header/ad-header';
import { AdSidebarLeft } from './ad/ad-sidebar/ad-sidebar-left';
import { AdSidebarRight } from './ad/ad-sidebar/ad-sidebar-right';
import { filter } from 'rxjs';
import { Induction } from "./induction/induction";
import { AdHeaderSp } from "./ad/ad-header-sp/ad-header-sp";
import { AdFooter } from "./ad/ad-footer/ad-footer";
import { SupabaseService } from './services/supabase.service';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, Navbar, Footer, AdHeader, AdSidebarLeft, AdSidebarRight, Induction, AdHeaderSp, AdFooter],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements AfterViewInit {
  protected readonly title = signal('drive-record');
  constructor(private router: Router   , private supabaseService: SupabaseService,) { 

  }
  async ngOnInit() {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        setTimeout(() => {
          this.loadAds();
        }, 800);
      });

    const session =
      await this.supabaseService.getSession();

    console.log(
      'AppComponent session',
      session
    );
  }
  ngAfterViewInit(): void {
    setTimeout(() => {
      this.loadAds();
    }, 800); // ←少し長めに待つのがコツ
  }

  loadAds() {
    const ads = [
      {
        pid: 84776,
        mid: 592036,
        asid: 1928335,
        elementid: "im-d20e4fa6c9d84263b4a64e726dee32d8"
      },
      {
        pid: 84776,
        mid: 592090,
        asid: 1928451,
        elementid: "im-7c0ccaef7502471db573e0248e3cb417"
      },
      {
        pid: 84776,
        mid: 592036,
        asid: 1928367,
        elementid: "im-f3d4f04f0aef4da2a5a129e038c86895"
      },
      {
        pid: 84776,
        mid: 592036,
        asid: 1928336,
        elementid: "im-7f5f073e39424993925373fc399803a4"
      }
    ];

    ads.forEach(ad => {
      try {
        ((window as any).adsbyimobile = (window as any).adsbyimobile || []).push({
          ...ad,
          type: "banner",
          display: "inline"
        });
      } catch (e) {
        console.error('ad error:', e);
      }
    });
  }
}
