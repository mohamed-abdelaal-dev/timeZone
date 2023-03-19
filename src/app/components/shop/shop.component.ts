import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-shop',
  templateUrl: './shop.component.html',
  styleUrls: ['./shop.component.scss']
})
export class ShopComponent implements OnInit {
  rating: number;
public form:FormGroup;

shop: any = [
  {
    name:'Cake',
    desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    image: '../../../assets/images/products/Sweets-Transparent.png',
    price: 100,
    rating: 4
  },
  {
    name:'Cake',
    desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    image: '../../../assets/images/products/Sweets-Transparent.png',
    price: 100,
    rating: 4
  },
  {
    name:'Cake',
    desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    image: '../../../assets/images/products/Sweets-Transparent.png',
    price: 100,
    rating: 3
  },
  {
    name:'Cake',
    desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    image: '../../../assets/images/products/Sweets-Transparent.png',
    price: 100,
    rating: 2
  },
  {
    name:'Cake',
    desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    image: '../../../assets/images/products/Sweets-Transparent.png',
    price: 100,
    rating: 3
  },
  {
    name:'Cake',
    desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    image: '../../../assets/images/products/Sweets-Transparent.png',
    price: 100,
    rating: 2
  },
  {
    name:'Cake',
    desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    image: '../../../assets/images/products/Sweets-Transparent.png',
    price: 100,
    rating: 3
  },
  {
    name:'Cake',
    desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    image: '../../../assets/images/products/Sweets-Transparent.png',
    price: 100,
    rating: 2
  },
  {
    name:'Cake',
    desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    image: '../../../assets/images/products/Sweets-Transparent.png',
    price: 100,
    rating: 3
  },
  {
    name:'Cake',
    desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    image: '../../../assets/images/products/Sweets-Transparent.png',
    price: 100,
    rating: 2
  },
  {
    name:'Cake',
    desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    image: '../../../assets/images/products/Sweets-Transparent.png',
    price: 100,
    rating: 3
  },
  {
    name:'Cake',
    desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
    image: '../../../assets/images/products/Sweets-Transparent.png',
    price: 100,
    rating: 2
  },
]

  constructor(private fb: FormBuilder){
    this.rating = 4;
    this.form = this.fb.group({
      rating1: ['', Validators.required],
      rating2: [4]
    });
  }

  ngOnInit(): void {

  }
}
