import { DOCUMENT } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Component({
  standalone: false,
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss'],
})
export class SettingsComponent {
  btnLang = false;

  constructor(
    @Inject(DOCUMENT) private document: Document,
    public translate: TranslateService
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
}
