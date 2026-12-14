import { Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { HttpHeaders } from '@angular/common/http';

@Component({
  standalone: false,
  selector: 'app-verification',
  templateUrl: './verification.component.html',
  styleUrls: ['./verification.component.scss'],
})
export class VerificationComponent implements OnInit {
  code: any;

  constructor(
    private router: Router,
  ) {}

  verificationForm = new FormGroup({
    otp: new FormControl('', [Validators.required, Validators.minLength(4)]),
    // email: new FormControl('', [Validators.required]),
  });

  get otp() {
    return this.verificationForm.get('otp');
  }

  verificationCode() {
    // this.PostOtp();
    this.router.navigate(['/login']);
  }

  PostOtp() {
    this.startLoading();
    let mail = localStorage.getItem('Email');

    if ((mail = '')) {
      this.router.navigate(['login']);
    } else {
      const model = new Object({
        email: localStorage.getItem('Email'),
        code: this.verificationForm.controls.otp.value,
      });
      let header = new HttpHeaders({
        Authorization: localStorage.getItem('Token') ?? '',
        BranchId: localStorage.getItem('BranchId') ?? '',
      });
      // this.http.Post(Authorization.postverification, model, header).subscribe({
      //   next: (res) => {
      //     this.stopLoading();
      //     console.log(res);
      //     localStorage.setItem('Token', res.result.access_token);
      //     location.href = 'home';
      //     // this.router.navigate(['home'])
      //   },
      //   error: (err) => {
      //     console.log(err);
      //     Swal.fire({
      //       // position: 'top-end',
      //       icon: 'error',
      //       title: err.error.message,
      //       showConfirmButton: false,
      //       timer: 2500,
      //     });
      //   },
      // });
    }
  }

  resendCode() {
  //   this.startLoading();
  //   const model = new Object({
  //     user_email: localStorage.getItem('Email'),
  //   });
  //   let header = new HttpHeaders({
  //     Authorization: localStorage.getItem('Token') ?? '',
  //     BranchId: localStorage.getItem('BranchId') ?? '',
  //   });
  //   this.http.Post(Authorization.postResetCode, model, header).subscribe({
  //     next: (res) => {
  //       this.stopLoading();
  //       this.code = res.result.code;
  //       console.log(this.code);
  //     },
  //     error: (err) => {
  //       console.log(err);
  //       Swal.fire({
  //         // position: 'top-end',
  //         icon: 'error',
  //         title: err.error.message,
  //         showConfirmButton: false,
  //         timer: 2500,
  //       });
  //     },
  //   });
  }

  checkLogin() {
    if (localStorage.getItem('Token')) {
      this.router.navigate(['home']);
      console.log('Home');
    }
  }

  checkHeader() {
    let header = document.getElementById('header');
    let secondToolbar = document.getElementById('secondToolbar');
    header?.classList.add('hedden');
    secondToolbar?.classList.add('hedden');
    // header?.classList.remove('hedden');
    // secondToolbar?.classList.remove('hedden');
  }

  ngOnInit(): void {
    this.checkHeader();
    this.checkLogin();
    /* aos animation */
    // AOS.init();
  }
  startLoading() {
    // this.loadingBar.start();
    // this.spinner.show();
  }

  stopLoading() {
    // this.loadingBar.complete();
    // this.spinner.hide();
  }
}
