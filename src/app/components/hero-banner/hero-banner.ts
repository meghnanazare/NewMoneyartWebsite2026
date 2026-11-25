import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  NgZone,
  OnDestroy,
  ViewChild,
  inject
} from '@angular/core';

import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';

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
export class HeroBannerComponent implements AfterViewInit, OnDestroy {

  @Input({ required: true })
  config!: HeroBannerConfig;

  @ViewChild('heroVideo')
  private video?: ElementRef<HTMLVideoElement>;

  private readonly zone = inject(NgZone);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);

  private observer?: IntersectionObserver;

  private inView = true;

  private readonly onEnded = () => {
    this.restart();
  };

  private readonly onLoaded = () => {
    this.play();
  };

  private readonly onCanPlay = () => {
    this.play();
  };

  private readonly onPause = () => {
    const video = this.video?.nativeElement;

    if (
      this.inView &&
      !this.document.hidden &&
      video &&
      !video.ended
    ) {
      this.play();
    }
  };

  private readonly onVisibility = () => {
    if (!this.document.hidden && this.inView) {
      this.play();
    }
  };

  ngAfterViewInit(): void {

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const video = this.video?.nativeElement;

    if (!video) {
      return;
    }

    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.playsInline = true;

    this.zone.runOutsideAngular(() => {

      // Wait until video is actually loaded
      video.addEventListener('loadeddata', this.onLoaded);
      video.addEventListener('canplay', this.onCanPlay);

      video.addEventListener('ended', this.onEnded);
      video.addEventListener('pause', this.onPause);

      this.document.addEventListener(
        'visibilitychange',
        this.onVisibility
      );

      if ('IntersectionObserver' in window) {

        this.observer = new IntersectionObserver(
          ([entry]) => {

            this.inView = entry.isIntersecting;

            if (this.inView) {
              this.play();
            }

          },
          {
            threshold: 0.05
          }
        );

        this.observer.observe(video);

      } else {

        // Fallback for browsers without IntersectionObserver
        this.play();
      }

      // If video is already loaded
      if (video.readyState >= 2) {
        this.play();
      }

    });
  }

  ngOnDestroy(): void {

    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const video = this.video?.nativeElement;

    if (video) {

      video.removeEventListener(
        'loadeddata',
        this.onLoaded
      );

      video.removeEventListener(
        'canplay',
        this.onCanPlay
      );

      video.removeEventListener(
        'ended',
        this.onEnded
      );

      video.removeEventListener(
        'pause',
        this.onPause
      );
    }

    this.document.removeEventListener(
      'visibilitychange',
      this.onVisibility
    );

    this.observer?.disconnect();
    this.observer = undefined;
  }

  private play(): void {

    const video = this.video?.nativeElement;

    if (!video) {
      return;
    }

    if (video.readyState < 2) {
      return;
    }

    video.muted = true;

    const playPromise = video.play();

    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Browser autoplay restriction.
        // Playback will be retried on loaded/canplay/visibility events.
      });
    }
  }

  private restart(): void {

    const video = this.video?.nativeElement;

    if (!video) {
      return;
    }

    try {
      video.currentTime = 0;
    } catch {
      video.load();
    }

    this.play();
  }
}