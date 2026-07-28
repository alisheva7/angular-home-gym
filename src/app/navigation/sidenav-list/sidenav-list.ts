import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { MaterialModule } from "../../material.module";
import { RouterLink } from '@angular/router';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-sidenav-list',
  imports: [MaterialModule, RouterLink],
  templateUrl: './sidenav-list.html',
  styleUrl: './sidenav-list.css',
})
export class SidenavList implements OnInit {

  isAuth: boolean;

  constructor(private authService: AuthService) { }

  ngOnInit() {
    this.authService.authChange.subscribe({
      next: (res) => {
        this.isAuth = res;
      }
    })
  }

  @Output() closeSidenav = new EventEmitter<void>();

  onSidenavClose() {
    this.closeSidenav.emit();
  }

  onLogoutUser() {
    this.onSidenavClose();
    this.authService.logoutUser();
  }

}
