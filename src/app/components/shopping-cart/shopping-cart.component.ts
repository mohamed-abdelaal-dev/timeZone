import Swal from 'sweetalert2';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Component, OnInit } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-shopping-cart',
  templateUrl: './shopping-cart.component.html',
  styleUrls: ['./shopping-cart.component.scss'],
})
export class ShoppingCartComponent implements OnInit {
  count = 2;
  theme = 'dark';

  cartShopping = [
    {
      id: 1,
      name: 'Cake',
      imageUrl: 'assets/images/products/Sweets-PNG-Clipart.png',
      price: 100,
      count: 2,
      priceTotal: 200,
    },
    {
      id: 2,
      name: 'Cake',
      imageUrl: 'assets/images/products/cake-birthday.jpg',
      price: 150,
      count: 1,
      priceTotal: 150,
    },
    {
      id: 3,
      name: 'Cake',
      imageUrl: 'assets/images/products/cake-birthday.png',
      price: 200,
      count: 3,
      priceTotal: 600,
    },
  ];

  plus(count: any, id: any) {
    // for (let i = 0; i < this.cartShopping.length; i++) {
    //   this.cartShopping[i].id = id
    //   console.log(id);
    //   if(this.cartShopping[i].id == id) {
    //     this.cartShopping[i].count += count ;
    //     console.log(this.count);
    //   }
    // }

    if (this.count <= 1) {
      this.count;
      console.log(this.count);
    } else {
      this.count = this.count + 1;
      console.log(this.count);
    }
  }

  minus(count: any) {
    if (this.count <= 1) {
      this.count;
      console.log(this.count);
    } else {
      this.count = this.count - 1;
      console.log(this.count);
    }
  }

  formPromo = new FormGroup({
    promo: new FormControl('', Validators.required),
  });

  get promo() {
    return this.formPromo.get('promo');
  }

  addPromo() {
    let modal = this.formPromo.controls.promo.value;
    console.log(modal, 'modal');
  }

  deleteShopping() {
    // Swal.fire({
    //   title: 'Are you sure?',
    //   text: "You won't be able to revert this!",
    //   icon: 'warning',
    //   showCancelButton: true,
    //   confirmButtonColor: '#3085d6',
    //   cancelButtonColor: '#d33',
    //   confirmButtonText: 'Yes, delete it!'
    // }).then((result) => {
    //   if (result.isConfirmed) {
    //     Swal.fire(
    //       'Deleted!',
    //       'Your file has been deleted.',
    //       'success'
    //     )
    //   }
    // })
  }

  constructor() {

  }


  ngOnInit(): void {

  }
}
