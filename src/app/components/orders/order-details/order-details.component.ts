import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-order-details',
  templateUrl: './order-details.component.html',
  styleUrls: ['./order-details.component.scss'],
})
export class OrderDetailsComponent implements OnInit {
  constructor() {}

  orderDetails = [
    {
      id: 1,
      name: 'Cake',
      imageUrl: '../../../assets/images/products/Sweets-PNG-Clipart.png',
      price: 100,
      count: 2,
      priceTotal: 200,
    },
    {
      id: 2,
      name: 'Cake',
      imageUrl: '../../../assets/images/products/Sweets-PNG-Clipart.png',
      price: 100,
      count: 3,
      priceTotal: 300,
    },
    {
      id: 3,
      name: 'Cake',
      imageUrl: '../../../assets/images/products/Sweets-PNG-Clipart.png',
      price: 100,
      count: 5,
      priceTotal: 500,
    },
    {
      id: 1,
      name: 'Cake',
      imageUrl: '../../../assets/images/products/Sweets-PNG-Clipart.png',
      price: 100,
      count: 2,
      priceTotal: 200,
    },
    {
      id: 2,
      name: 'Cake',
      imageUrl: '../../../assets/images/products/Sweets-PNG-Clipart.png',
      price: 100,
      count: 3,
      priceTotal: 300,
    },
    {
      id: 3,
      name: 'Cake',
      imageUrl: '../../../assets/images/products/Sweets-PNG-Clipart.png',
      price: 100,
      count: 5,
      priceTotal: 500,
    },
  ];

  orderSummary = {
    status: 'Done',
    orderDate: new Date().toLocaleDateString(),
    delivary: 100,
    discount: 100,
    totalPrice: 500,
  };

  ngOnInit(): void {}
}
