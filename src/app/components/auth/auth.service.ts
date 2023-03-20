import { CookieService } from 'ngx-cookie-service';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private cookie:CookieService) { }

  isUserLogin(){
    if(this.cookie.get('token')) {
      return true;
    } else {
      return false;
    }
  }

}
