import { DOCUMENT } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';
import { CookieService } from 'ngx-cookie-service';
import { Component, OnInit, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
/* aos animation */
// import * as AOS from 'aos';
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  // rating: number;
  // public form: FormGroup;

  // Carousel
  images: any = [
    { path: 'https://wallpapers.com/images/featured/bpyrqqxn43wgvser.jpg' },
    { path: 'https://expertreviews.b-cdn.net/sites/expertreviews/files/styles/er_main_wide/public/2022/01/best_birthday_cake_-_lolas_cupcakes_gluten-free_choc_fudge.png?itok=P78JouU7' },
    { path: '../../../assets/images/carousel.jpg' },
    // { path: '../../../assets/images/soon.webp' },
  ]
  // categories
  categories: any[] = [
    {
      image: "../../../assets/images/categories/10.webp",
    },
    {
      image: "../../../assets/images/categories/11.webp",
    },
    {
      image: "../../../assets/images/categories/19.avif",
    },
    {
      image: "../../../assets/images/categories/25_off_Sep_2022_540x.webp",
    }
  ]

  trending: any = [
    {
      id: 1,
      name: 'Cake',
      desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image: '../../../assets/images/products/Sweets-Transparent.png',
      price: 100,
      rating: 4,
    },
    {
      id: 2,
      name: 'Cake',
      desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image: '../../../assets/images/products/Sweets-Transparent.png',
      price: 100,
      rating: 4,
    },
    {
      id: 3,
      name: 'Cake',
      desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image: '../../../assets/images/products/Sweets-Transparent.png',
      price: 100,
      rating: 3,
    },
    {
      id: 4,
      name: 'Cake',
      desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image: '../../../assets/images/products/Sweets-Transparent.png',
      price: 100,
      rating: 2,
    },
    {
      id: 5,
      name: 'Cake',
      desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image: '../../../assets/images/products/Sweets-Transparent.png',
      price: 100,
      rating: 3,
    },
    {
      id: 6,
      name: 'Cake',
      desc: 'details Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      image: '../../../assets/images/products/Sweets-Transparent.png',
      price: 100,
      rating: 2,
    },
  ];

  constructor(@Inject(DOCUMENT) private document: Document, public translate: TranslateService, private cookie:CookieService,private fb: FormBuilder) {
    // translate.addLangs(['en', 'ar']);
    // translate.setDefaultLang('en');

    // const browserLang = translate.getBrowserLang();
    // translate.use(browserLang?.match(/en|ar/) ? browserLang : 'en');

    // if (!localStorage.getItem('curentLang')) {
    //   localStorage.setItem('curentLang', 'en');
    //   this.document.getElementsByTagName('html')[0].lang = 'ar';
    //   this.document.getElementsByTagName('html')[0].dir = 'rtl';
    //   this.document.getElementById('Appcontainer')?.classList.add('is-rtl');
    // }
  }

  // changeLanguage(lang: string) {
  //   localStorage.setItem('curentLang', lang)
  //   this.translate.use(lang);
  //   if (lang == "en") {
  //     this.document.getElementsByTagName('html')[0].lang = 'en';
  //     this.document.getElementsByTagName('html')[0].dir = 'ltr';
  //     this.document.getElementById('Appcontainer')?.classList.remove('is-rtl');
  //     localStorage.setItem('curentLang', 'en')

  //   }
  //   else if (lang == "ar") {
  //     this.document.getElementsByTagName('html')[0].lang = 'ar';
  //     this.document.getElementsByTagName('html')[0].dir = 'rtl';
  //     this.document.getElementById('Appcontainer')?.classList.add('is-rtl');
  //     localStorage.setItem('curentLang', 'ar')
  //   }

  // }

      // this.rating = 4;
      // this.form = this.fb.group({
      //   rating1: ['', Validators.required],
      //   rating2: [4]
      // });

  nav!: string;
  ngOnInit() {
    localStorage.setItem(this.nav,"true");
    // AOS.init();
  }

}
