import { isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID, afterNextRender } from '@angular/core';
import AOS from 'aos';
import { BgBlueArcSectionComponent } from '../../components/bg-blue-arc-section/bg-blue-arc-section';
import { HeroBannerComponent, HeroBannerConfig } from '../../components/hero-banner/hero-banner';
import { LaptopSectionComponent } from '../../components/laptop-section/laptop-section';
import { MoneyartBusinessModelComponent } from '../../components/moneyart-business-model/moneyart-business-model';
import { MoneyartReadySectionComponent } from '../../components/moneyart-ready-section/moneyart-ready-section';
import { BusinessModelSectionComponent } from './sections/business-model-section/business-model-section';
import { FintechShowcaseComponent } from './sections/fintech-showcase/fintech-showcase';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroBannerComponent,
    LaptopSectionComponent,
    BusinessModelSectionComponent,
    MoneyartBusinessModelComponent,
    FintechShowcaseComponent,
    BgBlueArcSectionComponent,
    MoneyartReadySectionComponent,
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomePage {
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

  constructor(@Inject(PLATFORM_ID) private platformId: object) {
    afterNextRender(() => {
      if (isPlatformBrowser(this.platformId)) {
        AOS.init({ duration: 800, once: true, offset: 20, easing: 'ease-out-cubic' });
      }
    });
  }
}