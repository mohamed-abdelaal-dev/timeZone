import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  standalone: false,
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss'],
})
export class CheckoutComponent {
  _city: any;
  textCoupon: any;
  constructor(private route:Router) {}

  cityList = [{ city: 'Cairo' }, { city: 'South Sinai' }, { city: 'Dakahlia' }];

  cityValue(value: any) {
    this._city = value.target.value;
    // console.log(this.city);
  }

  checkoutForm = new FormGroup({
    firstName: new FormControl('', [Validators.required, Validators.minLength(3)]),
    lastName: new FormControl('', [Validators.required, Validators.minLength(3)]),
    phone: new FormControl('', [
      Validators.required,
      Validators.pattern('[0-9]+'),
      Validators.minLength(8),
      Validators.maxLength(13),
    ]),
    email: new FormControl(''),
    address: new FormControl('', Validators.required),
    address2: new FormControl(''),
    // country: new FormControl('', Validators.required),
    city: new FormControl('', Validators.required),
    zip: new FormControl(''),
  });

  get firstName() {
    return this.checkoutForm.get('firstName');
  }

  get lastName() {
    return this.checkoutForm.get('lastName');
  }

  get phone() {
    return this.checkoutForm.get('phone');
  }

  get email() {
    return this.checkoutForm.get('email');
  }

  get address() {
    return this.checkoutForm.get('address');
  }

  get address2() {
    return this.checkoutForm.get('address2');
  }

  get city() {
    return this.checkoutForm.get('city');
  }

  get zip() {
    return this.checkoutForm.get('zip');
  }

  checkout() {
    let model = {
      firstName: this.checkoutForm.controls.firstName.value,
      lastName: this.checkoutForm.controls.lastName.value,
      phone: this.checkoutForm.controls.phone.value,
      email: this.checkoutForm.controls.email.value,
      address: this.checkoutForm.controls.address.value,
      address2: this.checkoutForm.controls.address2.value,
      city: this.checkoutForm.controls.city.value,
      zip: this.checkoutForm.controls.zip.value,
    };
    console.log(model);

    Swal.fire({
      icon: 'success',
      title: 'Product Sent Successfully',
      // showConfirmButton: false,
      timer: 3000
    })

    setTimeout(() => {
      this.route.navigate(['#'])
    },1500)

  }

  couponForm = new FormGroup({
    coupon: new FormControl('', Validators.required),
  });

  get coupon() {
    return this.checkoutForm.get('coupon');
  }

  checkCoupon() {
    this.textCoupon = this.couponForm.controls.coupon.value;
    console.log(this.textCoupon);

    Swal.fire({
      icon: 'success',
      title: 'Coupon Sent Successfully',
      // showConfirmButton: false,
      timer: 1500
    })


  }
}
