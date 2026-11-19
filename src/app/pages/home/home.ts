import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, Inject, PLATFORM_ID, afterNextRender } from '@angular/core';
import AOS from 'aos';
import { HeroBannerComponent, HeroBannerConfig } from '../../components/hero-banner/hero-banner';
import { BusinessModelSectionComponent } from './sections/business-model-section/business-model-section';
import { FintechShowcaseComponent } from './sections/fintech-showcase/fintech-showcase';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, HeroBannerComponent, FintechShowcaseComponent, BusinessModelSectionComponent],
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

  constructor(@Inject(PLATFORM_ID) private platformId: object) {
    afterNextRender(() => {
      if (isPlatformBrowser(this.platformId)) {
        AOS.init({ duration: 800, once: true, offset: 20, easing: 'ease-out-cubic' });
      }
    });
  }
}
