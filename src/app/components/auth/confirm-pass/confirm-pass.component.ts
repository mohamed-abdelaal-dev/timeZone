import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Component, OnInit } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-confirm-pass',
  templateUrl: './confirm-pass.component.html',
  styleUrls: ['./confirm-pass.component.scss']
})
export class ConfirmPassComponent implements OnInit {

  showPassword: boolean = false;


  constructor() { }

  confirmPass = new FormGroup({
    password: new FormControl('', [
      Validators.required,
      Validators.pattern(
        /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{6,})/
      ),
    ]),
    confirmPassword: new FormControl('', [Validators.required]),
  });

  get password() {
    return this.confirmPass.get('password');
  }

  get confirmPassword() {
    return this.confirmPass.get('confirmPassword');
  }

  restPassword() {
    let modal = {
      passrowd: this.confirmPass.controls.password.value,
      passrowdPass: this.confirmPass.controls.confirmPassword.value
    }
    console.log(modal);

    // this.postResPass();
  }

  ngOnInit(): void {

  }

}
