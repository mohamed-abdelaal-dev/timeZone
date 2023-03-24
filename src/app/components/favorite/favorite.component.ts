import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-favorite',
  templateUrl: './favorite.component.html',
  styleUrls: ['./favorite.component.scss']
})
export class FavoriteComponent implements OnInit {

  rating: number;
  public form: FormGroup;
  constructor(private fb: FormBuilder){
    this.rating = 4;
    this.form = this.fb.group({
      rating1: ['', Validators.required],
      rating2: [4]
    });
  }

  favorite: any = [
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
      fav: true,
      rating: 3,
    },
    {
      id: 4,
      name: 'Cake',
      desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image: '../../../assets/images/products/cake-birthday1.jpg',
      price: 100,
      fav: true,
      rating: 2,
    },
    {
      id: 5,
      name: 'Cake',
      desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image: '../../../assets/images/products/cake-birthday2.jpg',
      price: 100,
      fav: true,
      rating: 3,
    },
    {
      id: 6,
      name: 'Cake',
      desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image: '../../../assets/images/products/cake-birthday3.jpg',
      price: 100,
      fav: true,
      rating: 2,
    },
  ];

  ngOnInit(): void {

  }
}
