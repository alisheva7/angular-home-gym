import { Component, EventEmitter, OnDestroy, OnInit, Output } from '@angular/core';
import { MaterialModule } from "../../material.module";
import { AuthService } from '../../auth/auth.service';
import { Subscription } from 'rxjs';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [MaterialModule, RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit, OnDestroy {

  @Output() sidenavtoggle = new EventEmitter<void>();
  isAuth: boolean;
  unsubscribeSubject: Subscription;

  constructor(private authService: AuthService) { }

  ngOnInit() {
    this.unsubscribeSubject = this.authService.authChange.subscribe({
      next: (response) => {
        this.isAuth = response;
      }
    })
  }

  ngOnDestroy() {
    this.unsubscribeSubject.unsubscribe();
  }

  onToggleSidenav() {
    this.sidenavtoggle.emit();
  }

  onLogoutUser() {
    this.authService.logoutUser();
  }

}
