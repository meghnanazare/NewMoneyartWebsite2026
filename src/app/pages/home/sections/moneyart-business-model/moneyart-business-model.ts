import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, Inject, NgZone, OnDestroy, PLATFORM_ID } from '@angular/core';

interface ServiceSlide {
  title: string;
  lines: string[];
  image: string;
  link: string;
}

@Component({
  selector: 'app-moneyart-business-model',
  standalone: true,
  templateUrl: './moneyart-business-model.html',
  styleUrl: './moneyart-business-model.scss',
})
export class MoneyartBusinessModelComponent implements AfterViewInit, OnDestroy {
  slides: ServiceSlide[] = [
    {
      title: 'White Label Solutions',
      lines: [
        'Ready-to-use fintech platforms with your own brand.',
        'Quick setup with full customization and SDKs access.',
        'Perfect for startups and big businesses.'
      ],
      image: '/src/assets/Images/white-label-img.png',
      link: '#contact'
    },
    {
      title: 'Api Services',
      lines: [
        'Easy-to-integrate APIs for AEPS, Recharge, PAN & more.',
        'Add services to your website or app.',
        'Simple guides and 24x7 tech support.'
      ],
      image: '/src/assets/Images/white-label-img.png',
      link: '#contact'
    },

  ];

  active = 0;

  private autoScrollTimer?: ReturnType<typeof setInterval>;
  private touchStartX = 0;
  private touchStartY = 0;

  constructor(
    @Inject(PLATFORM_ID) private platformId: object,
    private ngZone: NgZone,
  ) {}

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.ngZone.runOutsideAngular(() => {
        this.autoScrollTimer = setInterval(() => this.ngZone.run(() => this.next()), 5500);
      });
    }
  }

  ngOnDestroy(): void {
    if (this.autoScrollTimer !== undefined) {
      clearInterval(this.autoScrollTimer);
    }
  }

  prev(): void {
    this.active = (this.active - 1 + this.slides.length) % this.slides.length;
  }

  next(): void {
    this.active = (this.active + 1) % this.slides.length;
  }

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
}
