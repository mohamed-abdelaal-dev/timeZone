import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
/* aos animation */
// import * as AOS from 'aos';
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  rating: number;
  public form: FormGroup;

  // Carousel
  images: any = [
    { path: '../../../assets/images/carousel.jpg' },
    { path: '../../../assets/images/carousel.jpg' },
    { path: '../../../assets/images/carousel.jpg' },
  ]
  // categories
  categories: any[] = [
    {
      image: "../../../assets/images/categories/10.webp",
      btn: 'View'
    },
    {
      image: "../../../assets/images/categories/11.webp",
      btn: 'View'
    },
    {
      image: "../../../assets/images/categories/19.avif",
      btn: 'View'
    },
    {
      image: "../../../assets/images/categories/25_off_Sep_2022_540x.webp",
      btn: 'View'
    }
  ]

  // Carousel
  imageProduct: any = [
    { path: '../../../assets/images/products/sweet-archives-pictures-25.png' },
    { path: '../../../assets/images/products/Sweets-Free-Download-PNG.png' },
    { path: '../../../assets/images/products/Sweets-PNG-Clipart.png' },
    { path: '../../../assets/images/products/Sweets-Transparent.png' },
  ]


  constructor(private fb: FormBuilder){
    this.rating = 4;
    this.form = this.fb.group({
      rating1: ['', Validators.required],
      rating2: [4]
    });
  }

  nav!: string;
  ngOnInit() {
    localStorage.setItem(this.nav,"true");
    // AOS.init();  
  }

}
