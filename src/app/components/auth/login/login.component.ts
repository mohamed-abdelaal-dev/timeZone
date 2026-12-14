import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  standalone: false,
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {


  showPassword: boolean = false;

  constructor(private cookie:CookieService, private router:Router) {}

  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [
      Validators.required,
      // Validators.pattern('^(?=.*[A-Za-z])(?=.*\\d)[A-Za-z\\d]{6,}$'),
    ]),
    checkbox: new FormControl(''),
  });

  get email() {
    return this.loginForm.get('email');
  }

  get password() {
    return this.loginForm.get('password');
  }

  get checkbox() {
    return this.loginForm.get('checkbox');
  }

  loginUser() {
    // this.postLogin();
    console.log(this.loginForm.value);
    this.cookie.set('token','111');
    location.href = 'home';
    // this.router.navigate(['/home']);
  }

  ngOnInit(): void {

  }
}
