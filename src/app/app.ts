import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Footer } from './footer/footer';
import { CommonModule } from '@angular/common';
import { AdHeader } from './ad/ad-header/ad-header';
import { AdSidebarLeft } from './ad/ad-sidebar/ad-sidebar-left';
import { AdSidebarRight } from './ad/ad-sidebar/ad-sidebar-right';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, Navbar, Footer, AdHeader,  AdSidebarLeft, AdSidebarRight],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('drive-record');
}
