import { Component } from '@angular/core';
import { SwiperOptions } from 'swiper/types';

@Component({
  standalone: false,
  selector: 'app-about-us',
  templateUrl: './about-us.component.html',
  styleUrls: ['./about-us.component.scss'],
})
export class AboutUsComponent {

    // Carousel
  images: any = [
    'https://img.freepik.com/free-vector/abstract-colorful-floral-shape-with-logo_1035-8982.jpg',
    'https://img.freepik.com/free-vector/bird-colorful-logo-gradient-vector_343694-1365.jpg',
    'https://img.freepik.com/free-vector/abstract-colorful-floral-shape-with-logo_1035-8982.jpg',
    'https://img.freepik.com/free-vector/bird-colorful-logo-gradient-vector_343694-1365.jpg',
    'https://img.freepik.com/free-vector/abstract-colorful-floral-shape-with-logo_1035-8982.jpg',
    'https://img.freepik.com/free-vector/bird-colorful-logo-gradient-vector_343694-1365.jpg',
    'https://img.freepik.com/free-vector/abstract-colorful-floral-shape-with-logo_1035-8982.jpg',
    'https://img.freepik.com/free-vector/bird-colorful-logo-gradient-vector_343694-1365.jpg',
  ];
  config: SwiperOptions = {
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    spaceBetween: 30,
    autoplay: true,
    breakpoints: {
      // when window width is >= 320px
      320: {
        slidesPerView: 2,
        spaceBetween: 20
      },
      // when window width is >= 480px
      480: {
        slidesPerView: 3,
        spaceBetween: 30
      },
      // when window width is >= 640px
      640: {
        slidesPerView: 4,
        spaceBetween: 40
      },
      // when window width is >= 760px
      760: {
        slidesPerView: 5,
        spaceBetween: 50
      }
    },
    speed: 1000,
  };
  constructor() { }

}
