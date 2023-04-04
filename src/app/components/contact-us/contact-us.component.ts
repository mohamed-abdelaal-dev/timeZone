import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.scss'],
})
export class ContactUsComponent {

  contactusForm = new FormGroup({
    name: new FormControl('', Validators.required),
    message: new FormControl('', [Validators.required, Validators.minLength(4)]),
  });

  get name() {
    return this.contactusForm.get('email');
  }

  get message() {
    return this.contactusForm.get('email');
  }

  sendMessage() {

  }
}
