import { DOCUMENT } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';
import { CookieService } from 'ngx-cookie-service';
import { Component, OnInit, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { SwiperOptions } from 'swiper';
import Swal from 'sweetalert2';

/* aos animation */
// import * as AOS from 'aos';
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  // Carousel
  images: any = [
    'https://wallpapers.com/images/featured/bpyrqqxn43wgvser.jpg',
    'https://expertreviews.b-cdn.net/sites/expertreviews/files/styles/er_main_wide/public/2022/01/best_birthday_cake_-_lolas_cupcakes_gluten-free_choc_fudge.png?itok=P78JouU7',
    'assets/images/carousel.jpg',
  ];
  config: SwiperOptions = {
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    spaceBetween: 30,
    autoplay: true,
    speed: 1000,
  };
  // categories
  categories: any[] = [
    {
      image: 'assets/images/categories/10.webp',
    },
    {
      image: 'assets/images/categories/11.webp',
    },
    {
      image: 'assets/images/categories/19.avif',
    },
    {
      image: 'assets/images/categories/25_off_Sep_2022_540x.webp',
    },
  ];

  trending: any = [
    {
      id: 1,
      name: 'Lorem ipsum dolor sit amet.',
      desc: 'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Non tempora doloremque soluta ab, accusamus veniam quasi. Debitis, provident voluptatem possimus consequuntur explicabo, nulla odio, unde deleniti blanditiis exercitationem nihil eos harum voluptatibus dolore neque quidem animi iure veritatis natus doloremque optio earum numquam doloribus ipsum! Dolore voluptate quisquam quas omnis facere consequuntur hic minima aperiam dolor cum similique sunt nisi ut quia eum delectus, magni repellat veritatis adipisci earum vitae officia! Tempore, earum quia est velit temporibus, esse deleniti incidunt sed maxime officiis non ut enim iste, tenetur qui sint quis? Consequatur quisquam velit, aut ab beatae ad asperiores architecto est obcaecati tempore aliquid quam. Mollitia veniam ea labore dolorem aliquid ullam sed architecto reiciendis, ipsam soluta obcaecati dolore unde minima incidunt. Voluptates explicabo sunt accusamus perspiciatis aliquid reiciendis qui, veritatis optio laborum corporis? Repudiandae perspiciatis ad odio. Minus sint, qui ut recusandae odio culpa. Voluptates magni itaque officiis laboriosam!',
      image: 'assets/images/products/Sweets-Transparent.png',
      price: 100,
      fav: true,
      rating: 4,
    },
    {
      id: 2,
      name: 'Cake',
      desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image: 'assets/images/products/cake-birthday.jpg',
      price: 100,
      fav: true,
      rating: 4,
    },
    {
      id: 3,
      name: 'Cake',
      desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image: 'assets/images/products/cake-birthday.png',
      price: 100,
      fav: false,
      rating: 3,
    },
  ];

  offers: any = [
    {
      id: 4,
      name: 'Cake',
      desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image: 'assets/images/products/cake-birthday1.jpg',
      price: 100,
      priceOffers: 90,
      fav: false,
      rating: 4,
      offers: 10
    },
    {
      id: 5,
      name: 'Cake',
      desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image: 'assets/images/products/cake-birthday2.jpg',
      price: 100,
      priceOffers: 95,
      fav: false,
      rating: 3,
      offers: 5
    },
    {
      id: 6,
      name: 'Cake',
      desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image: 'assets/images/products/cake-birthday3.jpg',
      price: 100,
      priceOffers: 80,
      fav: false,
      rating: 2,
      offers: 20
    },
  ];

  constructor(
    @Inject(DOCUMENT) private document: Document,
    public translate: TranslateService,
    private cookie: CookieService,
    private toastr: ToastrService,
    private fb: FormBuilder
  ) {}

  addProduct(name: any) {
    Swal.fire({
      icon: 'success',
      title: 'Product Added Successfully',
      text: name,
      // footer: '<a routerLink="shopping">Go A Shopping</a>'
      timer: 1500,
    });
    // this.toastr.success('Product Added Successfully',id);
  }

  ngOnInit() {
    console.log(this.images);
  }
}
