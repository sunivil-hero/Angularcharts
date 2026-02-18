import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private user = {
    name: 'sunivil',
    avatar: 'assets/profile.jpg'
  };

  getUser() {
    return this.user;
  }

  logout() {
    console.log('User logged out'); // replace with actual logout logic
  }
}
