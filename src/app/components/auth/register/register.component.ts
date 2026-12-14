import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Component, OnInit } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent implements OnInit {

  showPassword: boolean = false;


  constructor() { }



  registerForm = new FormGroup({
    fullName: new FormControl('', [
      Validators.required,
      Validators.minLength(3),
      Validators.pattern('[A-Za-z]*'),
    ]),
    email: new FormControl('', [Validators.required, Validators.email]),
    // Address: new FormControl('', [Validators.required, Validators.minLength(3)]),
    tel: new FormControl('', [
      Validators.required,
      Validators.pattern('[0-9]+'),
      Validators.minLength(8),
      Validators.maxLength(13),
    ]),
    password: new FormControl('', [
      Validators.required,
      Validators.pattern(
        /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{6,})/
      ),
    ]),
    confirmPassword: new FormControl('', [Validators.required,
    Validators.pattern(
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{6,})/
    ),
    ]),
  });

  get fullName() {
    return this.registerForm.get('fullName');
  }

  get email() {
    return this.registerForm.get('email');
  }

  get tel() {
    return this.registerForm.get('tel');
  }

  get password() {
    return this.registerForm.get('password');
  }

  get confirmPassword() {
    return this.registerForm.get('confirmPassword');
  }

  addUser() {
    console.log(this.registerForm.value);
    // this.postRegister();
  }

  // postRegister() {
  //   this.startLoading();
  //   const formData = new FormData();

  //   formData.append('firstName',this.registerForm.value.firstName??"");
  //   formData.append('lastName',this.registerForm.value.lastName??"");
  //   formData.append('Email',this.registerForm.value.email??"");
  //   formData.append('Address',this.registerForm.value.Address??"");
  //   formData.append('Phone',this.registerForm.value.tel??"");
  //   formData.append('password',this.registerForm.value.password??"");
  //   formData.append('PasswordConfirm',this.registerForm.value.confirmPassword??"");


  //   let header = new HttpHeaders({
  //     // BranchId: '1'
  //     BranchId: localStorage.getItem('BranchId') ?? '',
  //   });

  //   this.http.Post(Authorization.postRegister, formData,header).subscribe({
  //     next: (res) => {
  //       this.stopLoading();
  //       console.log(res);
  //       this.registerCode = res.result.code;
  //       console.log(this.registerCode);
  //       let mail = this.registerForm.value.email;
  //       localStorage.setItem('Email', mail??"");

  //       this.router.navigate(['register/verfication']);
  //       // location.href = 'register/verfication';


  //     },
  //     error: (err) => {
  //         this.stopLoading();
  //         console.log(err);
  //         Swal.fire({
  //           // position: 'top-end',
  //           icon: 'error',
  //           title: err.error.message,
  //           showConfirmButton: false,
  //           timer: 2500
  //         })
  //       },
  //     });
  // }

  nav ='';

  ngOnInit(): void {
    // this.header = false;
    localStorage.setItem(this.nav,"false")

    // localStorage.getItem(header)
  }
}
