import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Component, OnInit } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-change-pass',
  templateUrl: './change-pass.component.html',
  styleUrls: ['./change-pass.component.scss']
})
export class ChangePassComponent implements OnInit {

  showPassword: boolean = false;

  constructor() { }
  confirmPass = new FormGroup({
    password: new FormControl('', [Validators.required]),
    newPassword: new FormControl('', [
      Validators.required,
      Validators.pattern(
        /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{6,})/
      ),
    ]),
    newPasswordConfirm: new FormControl('', [Validators.required]),
  });

  get password() {
    return this.confirmPass.get('password');
  }

  get newPassword() {
    return this.confirmPass.get('newPassword');
  }

  get newPasswordConfirm() {
    return this.confirmPass.get('newPasswordConfirm');
  }

  restPassword() {
      const model = new Object({
      password: this.confirmPass.controls.password.value,
      newPassword: this.confirmPass.controls.newPassword.value,
      newPasswordConfirm: this.confirmPass.controls.newPasswordConfirm.value,
    });
    console.log(model);

    // this.postResPass();
  }

  // postResPass() {
  //   this.startLoading();
  //   let header = new HttpHeaders({
  //     Authorization: localStorage.getItem('Token') ?? '',
  //     BranchId: localStorage.getItem('BranchId') ?? '',
  //   });
  //   const model = new Object({
  //     password: this.confirmPass.controls.password.value,
  //     newPassword: this.confirmPass.controls.newPassword.value,
  //     newPasswordConfirm: this.confirmPass.controls.newPasswordConfirm.value,
  //   });
  //   this.loading = true;
  //   // console.log(header);

  //   this.http.Post(Authorization.postChangePassword, model, header).subscribe({
  //     next: (res) => {
  //       this.stopLoading();
  //       this.loading = false;
  //       console.log(res);
  //       Swal.fire({
  //         icon: 'success',
  //         title: res.msg,
  //         showConfirmButton: false,
  //         timer: 3000
  //       })
  //       this.router.navigate(['settings']);
  //     },
  //     error: (err) => {
  //       Swal.fire({
  //         icon: 'error',
  //         title: err.error.message,
  //         showConfirmButton: false,
  //         timer: 3000
  //       })
  //       console.log(err);
  //     },
  //   });
  // }

  ngOnInit(): void {

  }
}
