import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Component, OnInit } from '@angular/core';
import {
  NgxGalleryAnimation,
  NgxGalleryImage,
  NgxGalleryOptions,
} from '@kolkov/ngx-gallery';
// star rating
import { RatingModule } from 'ngx-rating';

@Component({
  selector: 'app-prod-details',
  templateUrl: './prod-details.component.html',
  styleUrls: ['./prod-details.component.scss'],
})
export class ProdDetailsComponent implements OnInit {
  galleryOptions!: NgxGalleryOptions[];
  galleryImages!: NgxGalleryImage[];

  count = 1;
  _sizeValue = 'S';
  offers: any;
  priceOffers: any;
  _priceValue = 100;

  constructor() {}

  reviewForm = new FormGroup({
    // rate: new FormControl('', Validators.required),
    desc: new FormControl('', Validators.required),
  });

  rate = 5;

  addReview() {
    let model = {
      rate: this.rate,
      desc: this.reviewForm.controls.desc.value,
    };

    console.log(model);
  }

  size = [
    {
      size: 'S',
      price: 100,
    },
    {
      size: 'M',
      price: 150,
    },
    {
      size: 'L',
      price: 200,
      priceOffers: 100,
      offers: 50,
    },
  ];

  prodDetails = {
    title: 'Best Birthday Cake',
    reviews: 15,
    rating: 4.5,
    details:
      'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates ipsam minima inventore exercitationem vel ab obcaecati perspiciatis, iusto quaerat porro!',
  };

  sizeValue(size: any, price: any, offers: any, priceOffers: any) {
    this._sizeValue = size;
    this._priceValue = price;
    this.offers = offers;
    this.priceOffers = priceOffers;
  }

  plus() {
    this.count = this.count + 1;
  }

  minus() {
    if (this.count <= 1) {
      this.count;
      console.log(this.count);
    } else {
      this.count = this.count - 1;
    }
  }

  addToCart() {
    if (!this.offers) {
      let modal = {
        id: 1,
        size: this._sizeValue,
        count: this.count,
      };
      console.log('none',modal);
    } else {
      let modal = {
        id: 1,
        size: this._sizeValue,
        count: this.count,
        offers: this.offers,
      };
      console.log('offers',modal);
    }
    // let modal = {
    //   id: 1,
    //   size: this._sizeValue,
    //   count: this.count,
    // };
  }

  images: any = [
    { path: 'assets/images/products/cake-birthday.jpg' },
    { path: 'assets/images/products/cake-birthday1.jpg' },
    { path: 'assets/images/products/cake-birthday2.jpg' },
    { path: 'assets/images/products/cake-birthday3.jpg' },
    { path: 'assets/images/products/cake-birthday.png' },
    // { path: 'assets/images/soon.webp' },
  ];

  rating: any = [
    {
      name: 'Mohamed Abdo',
      image: 'assets/profile.jpeg',
      rate: 4.5,
      desc: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptatibus, sit.',
    },
    {
      name: 'Mohamed Abdo',
      image: 'assets/profile.jpg',
      rate: 3.5,
      desc: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptatibus, sit.',
    },
    {
      name: 'Mohamed Abdo',
      image: 'assets/profile.png',
      rate: 5,
      desc: 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptatibus, sit.',
    },
  ];

  related: any = [
    {
      id: 4,
      name: 'Cake',
      desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image: 'assets/images/products/cake-birthday1.jpg',
      price: 100,
      fav: false,
      rating: 2,
    },
    {
      id: 5,
      name: 'Cake',
      desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image: 'assets/images/products/cake-birthday2.jpg',
      price: 100,
      fav: true,
      rating: 3,
    },
    {
      id: 6,
      name: 'Cake',
      desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image: 'assets/images/products/cake-birthday3.jpg',
      price: 100,
      fav: false,
      rating: 2,
    },
  ];

  ngOnInit(): void {
    this.galleryOptions = [
      {
        width: '600px',
        height: '400px',
        thumbnailsColumns: 4,
        imageAnimation: NgxGalleryAnimation.Slide,
      },
      // max-width 800
      {
        breakpoint: 800,
        width: '100%',
        height: '600px',
        imagePercent: 80,
        thumbnailsPercent: 20,
        thumbnailsMargin: 20,
        thumbnailMargin: 20,
      },
      // max-width 400
      {
        breakpoint: 400,
        imageAutoPlay: true,
        imageAutoPlayInterval: 2000,
        imageAutoPlayPauseOnHover: true,
        preview: false,
      },
    ];

    this.galleryImages = [
      {
        small: 'assets/images/products/cake-birthday.jpg',
        medium: 'assets/images/products/cake-birthday.jpg',
        big: 'assets/images/products/cake-birthday.jpg',
      },
      {
        small: 'assets/images/products/cake-birthday.png',
        medium: 'assets/images/products/cake-birthday.png',
        big: 'assets/images/products/cake-birthday.png',
      },
      {
        small: 'assets/images/products/cake-birthday1.jpg',
        medium: 'assets/images/products/cake-birthday1.jpg',
        big: 'assets/images/products/cake-birthday1.jpg',
      },
      {
        small: 'assets/images/products/cake-birthday2.jpg',
        medium: 'assets/images/products/cake-birthday2.jpg',
        big: 'assets/images/products/cake-birthday2.jpg',
      },
      {
        small: 'assets/images/products/cake-birthday3.jpg',
        medium: 'assets/images/products/cake-birthday3.jpg',
        big: 'assets/images/products/cake-birthday3.jpg',
      },
    ];

    //Scroll to top:
    window.scroll(0, 0);
  }
}
