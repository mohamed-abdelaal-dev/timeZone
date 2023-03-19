import { CookieService } from 'ngx-cookie-service';
import { DOCUMENT } from '@angular/common';
import { Component, OnInit, ViewChild, ElementRef, Inject, HostListener } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';


@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  btnLogin = false;
  btnLang = false;
  isSticky: boolean = false;

  constructor(@Inject(DOCUMENT) private document: Document, public translate: TranslateService, private cookie:CookieService) {
    translate.addLangs(['en', 'ar']);
    translate.setDefaultLang('en');

    const browserLang = translate.getBrowserLang();
    translate.use(browserLang?.match(/en|ar/) ? browserLang : 'en');
  }
  changeLanguage(lang: string) {
    localStorage.setItem('curentLang', lang)
    this.translate.use(lang);
    if (lang == "en") {
      this.document.getElementsByTagName('html')[0].lang = 'en';
      this.document.getElementsByTagName('html')[0].dir = 'ltr';
      this.document.getElementById('Appcontainer')?.classList.remove('is-rtl');
      this.btnLang = false;
      // $('#lang').modal('hide');

    }
    else if (lang == "ar") {
      this.document.getElementsByTagName('html')[0].lang = 'ar';
      this.document.getElementsByTagName('html')[0].dir = 'rtl';
      this.document.getElementById('Appcontainer')?.classList.add('is-rtl');
      this.btnLang = true;
      // $('#lang').modal('hide');
    }
  }

  ckeckLogin() {
    if(this.cookie.get('token') == '') {
      this.btnLogin = false;
    }else {
      this.btnLogin = true;
    }
  }

  ngOnInit(): void {
    this.ckeckLogin();
  }
}
