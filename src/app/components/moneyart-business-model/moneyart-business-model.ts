import { Component } from '@angular/core';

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
export class MoneyartBusinessModelComponent {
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
