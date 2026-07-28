import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MaterialModule } from '../../material.module';
import { AuthService } from '../auth.service';
import { UIService } from '../../shared/ui.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-login',
  imports: [FormsModule, MaterialModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit, OnDestroy {

  loadingStateSubs: Subscription;
  isLoading: boolean = false;

  constructor(private authService: AuthService, private uiService: UIService) { }

  ngOnInit() {
    this.loadingStateSubs = this.uiService.loadingState.subscribe({
      next: (isLoading: boolean) => {
        this.isLoading = isLoading;
      }
    })
  }

  ngOnDestroy() {
    this.loadingStateSubs.unsubscribe();
  }

  onSubmit(form: NgForm) {
    this.authService.loginUser({
      email: form.value.email,
      password: form.value.password
    });
  }

}
