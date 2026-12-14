import { AfterViewInit, Component, ElementRef, Input, OnDestroy } from '@angular/core';
import Swiper from 'swiper';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { SwiperOptions } from 'swiper/types';

/** Small wrapper around Swiper for slides projected into <swiper [config]="...">. */
@Component({
  selector: 'swiper',
  standalone: false,
  template: '<ng-content></ng-content>',
  host: { class: 'swiper', style: 'display: block' },
})
export class SwiperComponent implements AfterViewInit, OnDestroy {
  @Input() config: SwiperOptions = {};
  private swiper?: Swiper;

  constructor(private host: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    this.swiper = new Swiper(this.host.nativeElement, {
      modules: [Autoplay, Navigation, Pagination],
      observer: true,
      ...this.config,
    });
  }

  ngOnDestroy(): void {
    this.swiper?.destroy();
  }
}
