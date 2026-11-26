import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, HostListener, Inject, PLATFORM_ID } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class HeaderComponent {
  navItems = [
    { label: 'Home', href: '#top' },
     { label: 'Products', href: '#products' },
    { label: 'Solutions', href: '#solutions' },
    { label: 'About Us', href: '#about' },
  ];

  isMenuOpen = false;
  isScrolled = false;

  constructor(@Inject(PLATFORM_ID) private platformId: object) {}

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.isScrolled = window.scrollY > 24;
    }
  }
}
