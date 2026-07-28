import { Component, OnDestroy, OnInit } from '@angular/core';
import { MaterialModule } from '../../material.module';
import { FormsModule, NgForm } from '@angular/forms';
import { AuthService } from '../auth.service';
import { UIService } from '../../shared/ui.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-signup',
  imports: [MaterialModule, FormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup implements OnInit, OnDestroy {

  loadingStateSubs: Subscription;
  isLoading: boolean = false;

  constructor(private authService: AuthService, private uiService: UIService) { }

  ngOnInit(): void {
    this.uiService.loadingState.subscribe({
      next: (isLoading) => {
        this.isLoading = isLoading;
      }
    })
  }

  ngOnDestroy(): void {
    this.loadingStateSubs.unsubscribe();
  }

  onSubmit(form: NgForm) {
    this.authService.registerUser({
      email: form.value.email,
      password: form.value.password
    })
  }

  test(pw: HTMLInputElement) {
    console.log(pw);
  }

}
