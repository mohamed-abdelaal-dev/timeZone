import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-shopping-cart',
  templateUrl: './shopping-cart.component.html',
  styleUrls: ['./shopping-cart.component.scss']
})
export class ShoppingCartComponent implements OnInit {

  count = 2 ;

  cartShopping = [
    {
      id: 1,
      name: "Cake",
      imageUrl: "../../../assets/images/products/Sweets-PNG-Clipart.png",
      price: 100,
      count: 2,
      priceTotal: 200
    },
    {
      id: 1,
      name: "Cake",
      imageUrl: "../../../assets/images/products/Sweets-PNG-Clipart.png",
      price: 100,
      count: 2,
      priceTotal: 200
    },
    {
      id: 1,
      name: "Cake",
      imageUrl: "../../../assets/images/products/Sweets-PNG-Clipart.png",
      price: 100,
      count: 2,
      priceTotal: 200
    },

  ]

  plus() {
    this.count = this.count + 1;
    console.log(this.count);

  }

  minus() {
    if(this.count <= 1) {
      this.count;
      console.log(this.count);
    } else {
      this.count = this.count - 1;
      console.log(this.count);
    }
  }

  formPromo = new FormGroup({
    promo: new FormControl('',Validators.required)
  })

  get promo() {
    return this.formPromo.get('promo');
  }

  addPromo() {
    let modal = this.formPromo.controls.promo.value;
    console.log(modal, 'modal');

  }

  constructor() { }


  ngOnInit(): void {

  }

}
