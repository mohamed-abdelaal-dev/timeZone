import { FormGroup, FormControl, Validators } from '@angular/forms';
import { CookieService } from 'ngx-cookie-service';
import { TranslateService } from '@ngx-translate/core';
import { DOCUMENT } from '@angular/common';
import { Router } from '@angular/router';
import { Component, OnInit, Inject } from '@angular/core';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
})
export class ProfileComponent implements OnInit {
  btnLang = false;

  constructor(
    private router: Router,
    @Inject(DOCUMENT) private document: Document,
    public translate: TranslateService,
    private cookie: CookieService
  ) {

    if (localStorage.getItem('curentLang') == 'en') {
      this.btnLang = false;
    } else {
      this.btnLang = true;
    }
  }

  changeLanguage(lang: string) {
    localStorage.setItem('curentLang', lang);
    this.translate.use(lang);
    if (lang == 'en') {
      // location.href = 'profile';
      this.document.getElementsByTagName('html')[0].lang = 'en';
      this.document.getElementsByTagName('html')[0].dir = 'ltr';
      this.document.getElementById('Appcontainer')?.classList.remove('is-rtl');
      this.btnLang = false;
    } else if (lang == 'ar') {
      // location.href = 'profile';
      this.document.getElementsByTagName('html')[0].lang = 'ar';
      this.document.getElementsByTagName('html')[0].dir = 'rtl';
      this.document.getElementById('Appcontainer')?.classList.add('is-rtl');
      this.btnLang = true;
    }
  }

  profile = {
    image:'../../../assets/profile.png',
    name:'Mohamed Abdo',
    email: 'mohamed.abdo@mail.com',
    phone: '01012345678',
    address: 'Lorem ipsum dolor sit amet consectetur adipisicing elit'
  }

  imageUrl = this.profile.image;
  showPreview(e: any) {
    if (e.target.files) {
      let reader = new FileReader();
      reader.readAsDataURL(e.target.files[0]);
      reader.onload = (event: any) => {
        this.imageUrl = event.target.result;
        console.log(this.imageUrl);
      };
    }
  }

  profileForm = new FormGroup({
    name: new FormControl('', Validators.required),
    image: new FormControl('', Validators.required),
    email: new FormControl(''),
    phone: new FormControl('', Validators.required),
    address: new FormControl('', Validators.required),
  });


  updateProfile() {
    let model = {
      name: this.profileForm.controls.name.value,
      image: this.imageUrl,
      email: this.profileForm.controls.email.value,
      phone: this.profileForm.controls.phone.value,
      address: this.profileForm.controls.address.value,
    };

    console.log(model);
  }

  ngOnInit(): void {}
}
