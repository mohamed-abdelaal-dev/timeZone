import { Component, OnInit } from '@angular/core';
import {
  NgxGalleryAnimation,
  NgxGalleryImage,
  NgxGalleryOptions,
} from '@kolkov/ngx-gallery';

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
  _priceValue = 100;

  constructor() {}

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
    },
  ];

  prodDetails = {
    title: "Best Birthday Cake",
    reviews: 4.1,
    rating: 4,
    details:
      'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Voluptates ipsam minima inventore exercitationem vel ab obcaecati perspiciatis, iusto quaerat porro!',
  };

  sizeValue(size: any, price: any) {
    this._sizeValue = size;
    this._priceValue = price;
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
    let modal = {
      id: 1,
      size: this._sizeValue,
      count: this.count
    }
    console.log(modal);

  }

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
        small: '../../../assets/images/products/cake-birthday.jpg',
        medium: '../../../assets/images/products/cake-birthday.jpg',
        big: '../../../assets/images/products/cake-birthday.jpg',
      },
      {
        small: '../../../assets/images/products/cake-birthday.png',
        medium: '../../../assets/images/products/cake-birthday.png',
        big: '../../../assets/images/products/cake-birthday.png',
      },
      {
        small: '../../../assets/images/products/cake-birthday1.jpg',
        medium: '../../../assets/images/products/cake-birthday1.jpg',
        big: '../../../assets/images/products/cake-birthday1.jpg',
      },
      {
        small: '../../../assets/images/products/cake-birthday2.jpg',
        medium: '../../../assets/images/products/cake-birthday2.jpg',
        big: '../../../assets/images/products/cake-birthday2.jpg',
      },
      {
        small: '../../../assets/images/products/cake-birthday3.jpg',
        medium: '../../../assets/images/products/cake-birthday3.jpg',
        big: '../../../assets/images/products/cake-birthday3.jpg',
      },
    ];
  }
}
