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
    
      title: 'For Developers',
      description:
        'Bring your fintech ideas to life with Moneyart’s powerful APIs and seamless integration capabilities. Build, customize, and scale innovative financial applications faster with secure, flexible technology designed to simplify development and deliver exceptional digital experiences.',
      illustration: '/src/assets/Images/Shipping.gif',
      position: 'left',
    },
    {
     
      title: 'For Retailers',
      description:
        'Simplify everyday business operations with Moneyart’s smart fintech solutions. Enable seamless payments, enhance customer experiences, and gain real-time transaction insights to improve efficiency, build customer loyalty, and grow your retail business with confidence.',
      illustration: '/src/assets/Images/RetailerStorefront.gif',
      position: 'center',
    },
    {
     
      title: 'Innovation and Growth',
      description:
        'Turn possibilities into progress with Moneyart’s scalable fintech ecosystem. Leverage customizable white-label solutions, secure transactions, and real-time insights to accelerate innovation, unlock new opportunities, and expand your business with confidence.',
      illustration: '/src/assets/Images/Innovation.gif',
      position: 'right',
    },
  ];

  fintechShowcaseExpanded = false;

  toggleFintechShowcase(): void {
    this.fintechShowcaseExpanded = !this.fintechShowcaseExpanded;
  }
}
