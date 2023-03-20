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
    // translate.addLangs(['en', 'ar']);
    // translate.setDefaultLang('en');

    // const browserLang = translate.getBrowserLang();
    // translate.use(browserLang?.match(/en|ar/) ? browserLang : 'en');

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

  ngOnInit(): void {}
}
