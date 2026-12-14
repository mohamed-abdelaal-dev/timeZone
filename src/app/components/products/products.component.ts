import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Component, OnInit } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss'],
})
export class ProductsComponent implements OnInit {
  // bigTitle = ;
  rating: number;
  public form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.rating = 4;
    this.form = this.fb.group({
      rating1: ['', Validators.required],
      rating2: [4],
    });
  }

  products: any = [
    {
      id: 1,
      name: 'Cake',
      desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image: 'assets/images/products/Sweets-Transparent.png',
      price: 100,
      fav: true,
      rating: 4,
    },
    {
      id: 2,
      name: 'Cake Birthday',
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
      fav: false,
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

    //Scroll to top:
    window.scroll(0,0);
  }
}
