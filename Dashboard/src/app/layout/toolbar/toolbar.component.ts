import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatSidenav } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field'; 
import { MatInputModule } from '@angular/material/input';           
import { UserService } from '../../core/services/user.service';

@Component({
  selector: 'app-toolbar',
  standalone: true,
  imports: [
    MatToolbarModule,
     MatIconModule,
     CommonModule,
     MatMenuModule,
     MatFormFieldModule,
     MatInputModule
    ],

  templateUrl: './toolbar.component.html',
  styleUrls: ['./toolbar.component.scss']
})
export class ToolbarComponent {

  @Input() inputsidenav!: MatSidenav;
  user: any;

  profileToggle: boolean = false;
  dropdownVisible: boolean = false;

  constructor(private userService: UserService) {
    this.user = this.userService.getUser();
  }

  toggleSidenav() {
    this.inputsidenav.toggle();
  }

  toggleProfile() {
    this.profileToggle = !this.profileToggle;
    this.dropdownVisible = false;
  }

  toggleDropdown() {
    this.dropdownVisible = !this.dropdownVisible;
  }

  showAlert(message: string) {
    alert(message);
  }

  logout() {
    this.userService.logout();
  }
}
