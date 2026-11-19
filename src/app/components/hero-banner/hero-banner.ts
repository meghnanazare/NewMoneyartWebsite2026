import { Component, Input } from '@angular/core';

export interface HeroBannerAction {
  label: string;
  href: string;
  variant: 'primary' | 'secondary';
}

export interface HeroBannerSupportingContent {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
  action?: HeroBannerAction;
}

export interface HeroBannerConfig {
  showBanner: boolean;
  backgroundImage: string;
  gif: string;
  title: string;
  highlight?: string;
  description?: string;
  actions?: HeroBannerAction[];
  supportingContent?: HeroBannerSupportingContent;
}

@Component({
  selector: 'app-hero-banner',
  standalone: true,
  templateUrl: './hero-banner.html',
  styleUrl: './hero-banner.scss',
})
export class HeroBannerComponent {
  @Input({ required: true }) config!: HeroBannerConfig;
}
