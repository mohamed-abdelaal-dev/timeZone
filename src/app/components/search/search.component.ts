import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss']
})
export class SearchComponent implements OnInit {
  result = true;

  constructor() { }

  resultSearch =
  [
    {
      title:'Cake',
      desc:'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image:'../../../assets/images/products/Sweets-Transparent.png',
      price:250
    },
    {
      title:'Cake',
      desc:'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image:'../../../assets/images/products/Sweets-Transparent.png',
      price:250
    },
    {
      title:'Cake',
      desc:'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image:'../../../assets/images/products/Sweets-Transparent.png',
      price:250
    },
    {
      title:'Cake',
      desc:'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image:'../../../assets/images/products/Sweets-Transparent.png',
      price:250
    },
    {
      title:'Cake',
      desc:'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image:'../../../assets/images/products/Sweets-Transparent.png',
      price:250
    },
    {
      title:'Cake',
      desc:'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image:'../../../assets/images/products/Sweets-Transparent.png',
      price:250
    },
    {
      title:'Cake',
      desc:'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image:'../../../assets/images/products/Sweets-Transparent.png',
      price:250
    },
    {
      title:'Cake',
      desc:'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image:'../../../assets/images/products/Sweets-Transparent.png',
      price:250
    },
    {
      title:'Cake',
      desc:'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image:'../../../assets/images/products/Sweets-Transparent.png',
      price:250
    },
    {
      title:'Cake',
      desc:'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image:'../../../assets/images/products/Sweets-Transparent.png',
      price:250
    },
    {
      title:'Cake',
      desc:'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image:'../../../assets/images/products/Sweets-Transparent.png',
      price:250
    },
    {
      title:'Cake',
      desc:'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image:'../../../assets/images/products/Sweets-Transparent.png',
      price:250
    },
  ]

  send(data: any) {
    console.log(data);

  }

  ngOnInit(): void {

  }

}
