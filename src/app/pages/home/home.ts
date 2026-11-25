import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  Inject,
  NgZone,
  OnDestroy,
  PLATFORM_ID,
  afterNextRender,
  inject,
} from '@angular/core';
import AOS from 'aos';
import { HeroBannerComponent, HeroBannerConfig } from '../../components/hero-banner/hero-banner';
import { BusinessModelSectionComponent } from './sections/business-model-section/business-model-section';
import { FintechShowcaseComponent } from './sections/fintech-showcase/fintech-showcase';
interface ServiceSlide {
  title: string;     // cursive heading
  lines: string[];   // text lines under the heading
  image: string;     // lion / service image
  link: string;      // "Check Now!" target
}
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, HeroBannerComponent, FintechShowcaseComponent, BusinessModelSectionComponent],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomePage implements AfterViewInit, OnDestroy {
  heroConfig: HeroBannerConfig = {
    showBanner: true,
    backgroundImage: '/src/assets/Images/home-header-bg.svg',
    gif: '/src/assets/Images/Innovation.gif',
    title: 'Explore Future-Ready Banking System',
    highlight: '& Verification Technology',
    description:
      'Power smarter banking with next-gen technology and seamless verification solutions. Simplify transactions, strengthen security, and verify identities with confidence.',
    actions: [
      { label: 'Get Solution!', href: '#products', variant: 'primary' },
      { label: 'Contact Us', href: '#contact', variant: 'secondary' },
    ],
    supportingContent: {
      title: 'Next Generation Banking Solutions',
      highlight: 'for Modern Businesses',
      description: 'Looking to grow your business?',
    },
  };

  services = [
    {
      icon: 'fa-solid fa-wallet',
      title: 'Digital banking',
      text: 'Modern banking infrastructure for accounts, cards, pay-ins and outbound transfers.',
      accent: 'violet',
    },
    {
      icon: 'fa-solid fa-credit-card',
      title: 'Payment solutions',
      text: 'Advanced payment rails built to move funds seamlessly across channels and geographies.',
      accent: 'cyan',
    },
    {
      icon: 'fa-solid fa-chart-line',
      title: 'Financial technology',
      text: 'Data-driven financial tools designed to expand reach and improve customer retention.',
      accent: 'pink',
    },
    {
      icon: 'fa-solid fa-mobile-screen-button',
      title: 'Mobile app solutions',
      text: 'Reliable digital experiences for wallets, onboarding, customer support and lifestyle spend.',
      accent: 'gold',
    },
    {
      icon: 'fa-solid fa-building-columns',
      title: 'Business payments',
      text: 'Scalable infrastructure to support treasury, reconciliation and vendor payment workflows.',
      accent: 'purple',
    },
    {
      icon: 'fa-solid fa-sack-dollar',
      title: 'Smart management',
      text: 'Track budgets, optimize cash flow and automate financial outcomes with one system.',
      accent: 'lavender',
    },
  ];

  features = [
    { label: 'Real-time settlements', value: '400ms' },
    { label: 'Global coverage', value: '120+' },
    { label: 'Trusted by teams', value: '24k' },
  ];

  platformPoints = [
    'Cash management built for modern finance teams',
    'Intelligent automation for recurring payouts',
    'Enterprise-grade fraud protection and controls',
  ];

  stats = [
    { label: 'Average savings', value: '$2.4M' },
    { label: 'Customer satisfaction', value: '4.9/5' },
    { label: 'Faster onboarding', value: '2.1x' },
  ];
  /* Add / replace services here. Change `image` to each service's own image. */
  slides: ServiceSlide[] = [
    {
      title: 'White Label Solutions',
      lines: [
        'Ready-to-use fintech platforms with your own brand.',
        'Quick setup with full customization.',
        'Perfect for startups and big businesses.'
      ],
      image: '/src/assets/Images/white-label-img.png',
      link: '#contact'
    },
    {
      title: 'Payment Gateway',
      lines: [
        'Accept cards, UPI and wallets with a single integration.',
        'Smart routing with high success rates.',
        'Built for scale, secured end to end.'
      ],
      image: '/src/assets/Images/white-label-img.png',
      link: '#contact'
    },
    {
      title: 'Banking as a Service',
      lines: [
        'Launch accounts, cards and payouts on your own app.',
        'Licensed banking partners behind the scenes.',
        'Go live in weeks, not months.'
      ],
      image: '/src/assets/Images/white-label-img.png',
      link: '#contact'
    },
    {
      title: 'Bill Payments & Recharge',
      lines: [
        'Utilities, DTH, mobile and more in one place.',
        'Instant confirmation and commission payouts.',
        'Ready APIs for every operator.'
      ],
      image: '/src/assets/Images/white-label-img.png',
      link: '#contact'
    }
  ];

  active = 0;

  private touchStartX = 0;
  private touchStartY = 0;

  prev(): void {
    this.active = (this.active - 1 + this.slides.length) % this.slides.length;
  }

  next(): void {
    this.active = (this.active + 1) % this.slides.length;
  }

  /* swipe left / right on touch screens */
  onTouchStart(e: TouchEvent): void {
    this.touchStartX = e.changedTouches[0].clientX;
    this.touchStartY = e.changedTouches[0].clientY;
  }

  onTouchEnd(e: TouchEvent): void {
    const dx = e.changedTouches[0].clientX - this.touchStartX;
    const dy = e.changedTouches[0].clientY - this.touchStartY;

    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      dx < 0 ? this.next() : this.prev();
    }
  }
  /* ───────────── Laptop scroll-zoom ───────────── */
  private host = inject<ElementRef<HTMLElement>>(ElementRef);
  private zone = inject(NgZone);

  private readonly MIN_SCALE = 1;
  private readonly MAX_SCALE = 1.10;
  private readonly START_VIEWPORT_RATIO = 1;
  private readonly END_VIEWPORT_RATIO = 0.15;

  private section: HTMLElement | null = null;
  private frame: HTMLElement | null = null;
  private current = 1;
  private target = 1;
  private raf = 0;
  private findTries = 0;

  constructor(@Inject(PLATFORM_ID) private platformId: object) {
    afterNextRender(() => {
      if (isPlatformBrowser(this.platformId)) {
        AOS.init({ duration: 800, once: true, offset: 20, easing: 'ease-out-cubic' });
      }
    });
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.findLaptop();
  }

  /** Looks for the laptop markup; retries for a few frames in case it renders late (child component / @defer). */
  private findLaptop(): void {
    const root: ParentNode = this.host.nativeElement;
    this.section =
      (root.querySelector('.laptop-section') as HTMLElement | null) ??
      (document.querySelector('.laptop-section') as HTMLElement | null);
    this.frame = (this.section?.querySelector('.laptop-frame') as HTMLElement | null) ?? null;

    if (!this.section || !this.frame) {
      if (this.findTries++ < 120) {
        requestAnimationFrame(() => this.findLaptop());
      } else {
        console.warn('[laptop zoom] .laptop-section / .laptop-frame not found');
      }
      return;
    }

    this.zone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.onScroll, { passive: true, capture: true });
      window.addEventListener('resize', this.onScroll, { passive: true });
    });

    this.updateTarget();
    this.current = this.target;
    this.apply();
  }

  private onScroll = (): void => {
    this.updateTarget();
    if (!this.raf) this.raf = requestAnimationFrame(this.tick);
  };

  private updateTarget(): void {
    if (!this.section) return;
    const rect = this.section.getBoundingClientRect(); // not affected by the transform
    const vh = window.innerHeight;
    const start = vh * this.START_VIEWPORT_RATIO;
    const end = vh * this.END_VIEWPORT_RATIO;
    const p = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
    this.target = this.MIN_SCALE + (this.MAX_SCALE - this.MIN_SCALE) * p;
  }

  /** Eases toward the scroll target: zooms in on scroll down, back out on scroll up. */
  private tick = (): void => {
    this.current += (this.target - this.current) * 0.12;
    if (Math.abs(this.target - this.current) < 0.0005) this.current = this.target;
    this.apply();
    this.raf = this.current === this.target ? 0 : requestAnimationFrame(this.tick);
  };

  private apply(): void {
    if (!this.frame) return;
    this.frame.style.setProperty('--laptop-scale', this.current.toFixed(4));
  }

  ngOnDestroy(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    window.removeEventListener('scroll', this.onScroll, true);
    window.removeEventListener('resize', this.onScroll);
    cancelAnimationFrame(this.raf);
  }
}