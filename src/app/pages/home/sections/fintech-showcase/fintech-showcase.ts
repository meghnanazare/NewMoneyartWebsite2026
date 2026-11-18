import { Component } from '@angular/core';

@Component({
  selector: 'app-fintech-showcase',
  standalone: true,
  templateUrl: './fintech-showcase.html',
  styleUrl: './fintech-showcase.scss',
})
export class FintechShowcaseComponent {
  fintechAudiences = [
    {
    
      title: 'For Retailers',
      description:
        'Simplify everyday business operations with Moneyart’s smart fintech solutions. Enable seamless payments, smarter customer experiences, and real-time financial insights to improve efficiency and grow your retail business with confidence.',
      icon: 'fa-solid fa-store',
      detailIcon: 'fa-solid fa-cart-shopping',
      position: 'center',
    },
    {
     
      title: 'For Merchants',
      description:
        'Accept payments with confidence through secure processing, smooth integrations, and the tools you need to serve more customers and manage every transaction.',
      icon: 'fa-solid fa-credit-card',
      detailIcon: 'fa-solid fa-arrow-right-arrow-left',
      position: 'left',
    },
    {
     
      title: 'For Enterprises',
      description:
        'Scale financial operations with reliable infrastructure, powerful API integrations, and real-time reporting built to support your next stage of growth.',
      icon: 'fa-solid fa-building',
      detailIcon: 'fa-solid fa-chart-line',
      position: 'right',
    },
  ];

  fintechShowcaseExpanded = false;

  toggleFintechShowcase(): void {
    this.fintechShowcaseExpanded = !this.fintechShowcaseExpanded;
  }
}
