import { Router } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import { DOCUMENT } from '@angular/common';
import { Component, OnInit, ViewChild, ElementRef, Inject, HostListener } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { FormControl, FormGroup } from '@angular/forms';


@Component({
  standalone: false,
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  btnLogin = false;
  btnLang = false;
  isSticky: boolean = false;

  searchForm = new FormGroup({
    search: new FormControl('')
  })

  search() {
    console.log(this.searchForm.controls.search.value);
  }

  constructor(@Inject(DOCUMENT) private document: Document, public translate: TranslateService, private cookie:CookieService,private router:Router) {
    // translate.addLangs(['en', 'ar']);
    // translate.setDefaultLang('en');

    // const browserLang = translate.getBrowserLang();
    // translate.use(browserLang?.match(/en|ar/) ? browserLang : 'en');

    if (!localStorage.getItem('curentLang')) {
      localStorage.setItem('curentLang', 'en');
      this.document.getElementsByTagName('html')[0].lang = 'en';
      this.document.getElementsByTagName('html')[0].dir = 'ltr';
      this.document.getElementById('Appcontainer')?.classList.add('is-ltr');
    }
  }

  ckeckLogin() {
    if(this.cookie.get('token')) {
      this.btnLogin = true;
    }else {
      this.btnLogin = false;
    }
  }

  logout() {
    this.cookie.delete('token');
    location.href = 'login';
  }

  send(data: any) {
    if(data != '') {
      this.router.navigate(['search']);
    }
    console.log(data);

  }

  ngOnInit(): void {
    this.ckeckLogin();
  }
}
