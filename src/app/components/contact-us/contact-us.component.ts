import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.scss'],
})
export class ContactUsComponent {
  contactForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(3)]),
    phone: new FormControl('', [
      Validators.required,
      Validators.pattern(/^-?(0|[1-9]\d*)?$/),
      Validators.minLength(11),
      Validators.maxLength(11),
    ]),
    message: new FormControl('', Validators.required),
  });

  get name() {
    return this.contactForm.get('name');
  }

  get phone() {
    return this.contactForm.get('phone');
  }

  get message() {
    return this.contactForm.get('message');
  }

  sendMessage() {
    let model = {
      name: this.contactForm.controls.name.value,
      phone: this.contactForm.controls.phone.value,
      message: this.contactForm.controls.message.value,
    };

    console.log(model);
  }

}
