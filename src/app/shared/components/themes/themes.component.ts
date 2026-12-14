import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'themes',
  templateUrl: './themes.component.html',
  styleUrls: ['./themes.component.scss']
})
export class ThemesComponent {
  checkInput = false;
  darkMode = false;

  constructor() {
    this.themeCheck();
  }

  themeCheck() {
    if(localStorage.getItem('theme') == 'light' && localStorage.getItem('theme')) {
      // console.log('light');
      this.darkMode = false;
      this.checkInput = false;
      document.documentElement.setAttribute('data-theme', this.darkMode ? 'dark' : 'light');
    } else if(localStorage.getItem('theme') == 'dark') {
      // console.log('dark');
      this.checkInput = true;
      this.darkMode = true;
      document.documentElement.setAttribute('data-theme', this.darkMode ? 'dark' : 'light');
    }
  }

  toggleTheme() {
    if(localStorage.getItem('theme') == 'dark') {
      this.darkMode = false;
      localStorage.setItem('theme','light');
      document.documentElement.setAttribute('data-theme', this.darkMode ? 'dark' : 'light');
    }else {
      this.darkMode = true;
      // console.log('dark');
      localStorage.setItem('theme','dark');
      document.documentElement.setAttribute('data-theme', this.darkMode ? 'dark' : 'light');
    }
  }

}
