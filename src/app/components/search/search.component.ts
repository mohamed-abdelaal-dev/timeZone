import { Component, OnInit } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss'],
})
export class SearchComponent implements OnInit {
  result = true;
  textSearch!: string;
  searchD: any;

  constructor() {}

  resultSearch = [
    {
      id: 1,
      name: 'Cakee',
      desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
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
      price: 200,
      fav: true,
      rating: 4,
    },
    {
      id: 3,
      name: 'Cake',
      desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image: 'assets/images/products/cake-birthday.png',
      price: 300,
      fav: false,
      rating: 3,
    },
    {
      id: 4,
      name: 'Cake',
      desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image: 'assets/images/products/cake-birthday1.jpg',
      price: 150,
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

  send(data: any) {
    this.searchD = data;
    console.log(this.searchD);
  }

  ngOnInit(): void {}
}
