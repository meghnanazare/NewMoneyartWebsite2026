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
  private readonly MAX_SCALE = 1.10;
  private readonly START_VIEWPORT_RATIO = 1;
  private readonly END_VIEWPORT_RATIO = 0.15;

  private section: HTMLElement | null = null;
  private frame: HTMLElement | null = null;
  private video: HTMLVideoElement | null = null;
  private videoObserver: IntersectionObserver | null = null;
  private current = 1;
  private target = 1;
  private raf = 0;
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
      window.addEventListener('scroll', this.onScroll, { passive: true, capture: true });
      window.addEventListener('resize', this.onScroll, { passive: true });
    });

    this.updateTarget();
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
    this.updateTarget();
    if (!this.raf) this.raf = requestAnimationFrame(this.tick);
  };

  private updateTarget(): void {
    if (!this.section) return;
    const rect = this.section.getBoundingClientRect();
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
    this.videoObserver?.disconnect();
  }
}