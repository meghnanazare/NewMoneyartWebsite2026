import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  Component,
  ElementRef,
  Inject,
  NgZone,
  OnDestroy,
  PLATFORM_ID,
  inject,
} from '@angular/core';

@Component({
  selector: 'app-laptop-section',
  standalone: true,
  templateUrl: './laptop-section.html',
  styleUrl: './laptop-section.scss',
})
export class LaptopSectionComponent implements AfterViewInit, OnDestroy {
  private host = inject<ElementRef<HTMLElement>>(ElementRef);
  private zone = inject(NgZone);

  private readonly MIN_SCALE = 1;
  private readonly DESKTOP_MAX_SCALE = 1.12;
  private readonly TABLET_MAX_SCALE = 1.07;
  private readonly MOBILE_MAX_SCALE = 1.04;

  private section: HTMLElement | null = null;
  private frame: HTMLElement | null = null;
  private video: HTMLVideoElement | null = null;
  private videoObserver: IntersectionObserver | null = null;
  private motionPreference: MediaQueryList | null = null;
  private current = 1;
  private target = 1;
  private raf = 0;
  private scrollRaf = 0;
  private findTries = 0;

  constructor(@Inject(PLATFORM_ID) private platformId: object) {}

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
      this.motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
      this.motionPreference.addEventListener('change', this.onMotionPreferenceChange);
      window.addEventListener('scroll', this.onScroll, { passive: true, capture: true });
      window.addEventListener('resize', this.onScroll, { passive: true });
    });

    if (!this.motionPreference?.matches) this.updateTarget();
    this.current = this.target;
    this.apply();
    this.setupVideo();
  }

  /** NEW: keeps the screen video playing (loops forever) and pauses it while the laptop is off screen. */
  private setupVideo(): void {
    const video = (this.section?.querySelector('.screen-video') as HTMLVideoElement | null) ?? null;
    if (!video) return;
    this.video = video;

    video.muted = true; // browsers only autoplay muted video
    video.play().catch(() => {});

    if ('IntersectionObserver' in window) {
      this.zone.runOutsideAngular(() => {
        this.videoObserver = new IntersectionObserver((entries) => {
          for (const e of entries) {
            if (e.isIntersecting) video.play().catch(() => {});
            else video.pause();
          }
        });
        this.videoObserver.observe(video);
      });
    }
  }

  private onScroll = (): void => {
    if (this.motionPreference?.matches || this.scrollRaf) return;
    this.scrollRaf = requestAnimationFrame(() => {
      this.scrollRaf = 0;
      if (this.motionPreference?.matches) return;
      this.updateTarget();
      if (!this.raf) this.raf = requestAnimationFrame(this.tick);
    });
  };

  private updateTarget(): void {
    if (!this.section) return;
    const rect = this.section.getBoundingClientRect();
    const vh = window.innerHeight;
    const sectionCenter = rect.top + rect.height / 2;
    const maxDistance = (vh + rect.height) / 2;
    const progress = Math.min(1, Math.max(0, 1 - Math.abs(sectionCenter - vh / 2) / maxDistance));
    const easedProgress = progress * progress * (3 - 2 * progress);
    const viewportWidth = window.innerWidth;
    const maxScale = viewportWidth <= 767.98
      ? this.MOBILE_MAX_SCALE
      : viewportWidth <= 991.98
        ? this.TABLET_MAX_SCALE
        : this.DESKTOP_MAX_SCALE;
    this.target = this.MIN_SCALE + (maxScale - this.MIN_SCALE) * easedProgress;
  }

  private onMotionPreferenceChange = (event: MediaQueryListEvent): void => {
    if (event.matches) {
      cancelAnimationFrame(this.raf);
      this.raf = 0;
      this.current = this.MIN_SCALE;
      this.target = this.MIN_SCALE;
      this.apply();
      return;
    }

    this.onScroll();
  };

  /** Smoothly follows scroll progress in either direction. */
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
    this.motionPreference?.removeEventListener('change', this.onMotionPreferenceChange);
    cancelAnimationFrame(this.raf);
    cancelAnimationFrame(this.scrollRaf);
    this.videoObserver?.disconnect();
  }
}