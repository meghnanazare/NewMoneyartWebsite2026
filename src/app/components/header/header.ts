import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, ElementRef, HostListener, Inject, PLATFORM_ID } from '@angular/core';

interface MegaLink {
  label: string;
  desc: string;
  icon: string;   // font-awesome class
  href: string;
  tone: string;   // colour class, see header.scss (.tone-*)
  badge?: string; // optional small pill, e.g. "New"
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class HeaderComponent {
  /* `mega` marks the items that open a menu: 'products' = wide panel, 'solutions' = compact panel */
  navItems: { key: string; label: string; href: string; mega?: 'products' | 'solutions' }[] = [
    { key: 'home', label: 'Home', href: '#top' },
    { key: 'products', label: 'Products', href: '#products', mega: 'products' },
    { key: 'solutions', label: 'Solutions', href: '#solutions', mega: 'solutions' },
    { key: 'about', label: 'About Us', href: '#about' },
  ];

  /* ---- 8 products ---- */
  products: MegaLink[] = [
    { label: 'Moneyart Banking', desc: 'Digital banking & account services', icon: 'fa-solid fa-building-columns', href: '#product-banking', tone: 'tone-violet' },
    { label: 'Moneyart Pay', desc: 'Payment gateway for every channel', icon: 'fa-solid fa-credit-card', href: '#product-pay', tone: 'tone-blue' },
    { label: 'Moneyart Payout', desc: 'Instant disbursements & settlements', icon: 'fa-solid fa-money-bill-transfer', href: '#product-payout', tone: 'tone-teal' },
    { label: 'Moneyart Collect', desc: 'Smart collections & reminders', icon: 'fa-solid fa-hand-holding-dollar', href: '#product-collect', tone: 'tone-lime' },
    { label: 'Moneyart Connect', desc: 'SMS, voice & WhatsApp CPaaS', icon: 'fa-solid fa-tower-broadcast', href: '#product-connect', tone: 'tone-pink' },
    { label: 'Moneyart Verify', desc: 'KYC & identity verification', icon: 'fa-solid fa-user-shield', href: '#product-verify', tone: 'tone-indigo' },
    { label: 'GoldFlex', desc: 'Flexible gold-backed products', icon: 'fa-solid fa-coins', href: '#product-goldflex', tone: 'tone-gold' },
    { label: 'DigiGold', desc: 'Buy, save & sell digital gold', icon: 'fa-solid fa-gem', href: '#product-digigold', tone: 'tone-amber' },
  ];

  /* ---- solutions sub menu (edit the labels / links to your real ones) ---- */
  solutions: MegaLink[] = [
    { label: 'Banks & NBFCs', desc: 'Launch digital banking and lending journeys', icon: 'fa-solid fa-landmark', href: '#solution-banks', tone: 'tone-violet' },
    { label: 'Fintech Startups', desc: 'Go live fast with APIs and white-label', icon: 'fa-solid fa-rocket', href: '#solution-fintech', tone: 'tone-blue' },
    { label: 'Enterprises', desc: 'Payouts and collections at scale', icon: 'fa-solid fa-building', href: '#solution-enterprise', tone: 'tone-teal' },
    { label: 'E-commerce & Retail', desc: 'Accept payments across every channel', icon: 'fa-solid fa-bag-shopping', href: '#solution-retail', tone: 'tone-pink' },
    { label: 'Gold & Wealth', desc: 'Offer digital gold and savings', icon: 'fa-solid fa-coins', href: '#solution-gold', tone: 'tone-gold' },
    { label: 'Telecom & Utilities', desc: 'Bill payments and messaging', icon: 'fa-solid fa-bolt', href: '#solution-utility', tone: 'tone-lime' },
  ];

  isMenuOpen = false;
  isScrolled = false;
  openSub: string | null = null;

  private hoverTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(
    @Inject(PLATFORM_ID) private platformId: object,
    private host: ElementRef<HTMLElement>,
  ) {}

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
    if (!this.isMenuOpen) this.openSub = null;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
    this.openSub = null;
  }

  /* click / tap / keyboard (Enter, Space) */
  toggleSub(key: string): void {
    this.clearHover();
    this.openSub = this.openSub === key ? null : key;
  }

  /* hover only on the desktop / tablet bar (the mobile menu is an accordion) */
  hoverOpen(key: string): void {
    if (!this.canHover()) return;
    this.clearHover();
    this.openSub = key;
  }

  hoverClose(): void {
    if (!this.canHover()) return;
    this.clearHover();
    this.hoverTimer = setTimeout(() => (this.openSub = null), 140);
  }

  private clearHover(): void {
    if (this.hoverTimer) {
      clearTimeout(this.hoverTimer);
      this.hoverTimer = null;
    }
  }

  private canHover(): boolean {
    return (
      isPlatformBrowser(this.platformId) &&
      window.innerWidth >= 768 &&
      window.matchMedia('(hover: hover)').matches
    );
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event): void {
    if (this.openSub && !this.host.nativeElement.contains(event.target as Node)) {
      this.openSub = null;
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.openSub = null;
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.isScrolled = window.scrollY > 24;
    }
  }
}
