import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Component, OnInit } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-forgot-pass',
  templateUrl: './forgot-pass.component.html',
  styleUrls: ['./forgot-pass.component.scss']
})
export class ForgotPassComponent implements OnInit {
  otpCode: boolean = false;

  constructor() { }

  recoverForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
  });

  otpForm = new FormGroup({
    otp: new FormControl('', [Validators.required, Validators.minLength(4)]),
  });

  get email() {
    return this.recoverForm.get('email');
  }

  get otp() {
    return this.recoverForm.get('otp');
  }

  recoverPassword() {
    console.log(this.recoverForm.controls.email.value);
    this.otpCode = true;

    // this.postEmail();
  }

  sendOtp() {
    console.log(this.otpForm.controls.otp.value);

  }

  // sendOtp() {
  //   this.startLoading();
  //   const model = new Object({
  //     'email':localStorage.getItem('Email'),
  //     'code':this.otpForm.controls.otp.value,
  //   });
  //   let header = new HttpHeaders({
  //     Authorization: localStorage.getItem('Token') ?? '',
  //     BranchId: localStorage.getItem('BranchId') ?? '',
  //   });

  //   this.http.Post(Authorization.postVerfication,model,header).subscribe({
  //     next:(res) => {
  //       this.stopLoading();
  //       console.log(res);
  //       this.router.navigate(['confirmPass']);
  //     },error:(err) => {
  //       this.stopLoading();
  //       Swal.fire({
  //         icon: 'error',
  //         title: err.error.message,
  //         showConfirmButton: false,
  //         timer: 3000,
  //       });
  //       console.log(err);
  //     }
  //   })
  // }

  ngOnInit(): void {

  }

}
