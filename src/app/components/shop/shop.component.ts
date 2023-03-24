import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-shop',
  templateUrl: './shop.component.html',
  styleUrls: ['./shop.component.scss'],
})
export class ShopComponent implements OnInit {
  shop: any = [
    {
      id: 1,
      name: 'Cake',
      desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image: '../../../assets/images/products/Sweets-Transparent.png',
      price: 100,
      fav: true,
      rating: 4,
    },
    {
      id: 2,
      name: 'Cake',
      desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image: '../../../assets/images/products/cake-birthday.jpg',
      price: 100,
      fav: true,
      rating: 4,
    },
    {
      id: 3,
      name: 'Cake',
      desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image: '../../../assets/images/products/cake-birthday.png',
      price: 100,
      fav: false,
      rating: 3,
    },
    {
      id: 4,
      name: 'Cake',
      desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image: '../../../assets/images/products/cake-birthday1.jpg',
      price: 100,
      fav: false,
      rating: 2,
    },
    {
      id: 5,
      name: 'Cake',
      desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image: '../../../assets/images/products/cake-birthday2.jpg',
      price: 100,
      fav: false,
      rating: 3,
    },
    {
      id: 6,
      name: 'Cake',
      desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image: '../../../assets/images/products/cake-birthday3.jpg',
      price: 100,
      fav: false,
      rating: 2,
    },
  ];

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {}
}
