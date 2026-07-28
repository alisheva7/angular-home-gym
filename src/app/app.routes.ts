import { Routes } from '@angular/router';
import { Welcome } from './welcome/welcome';
import { Login } from './auth/login/login';
import { Signup } from './auth/signup/signup';
import { Training } from './training/training';
import { AuthGuard } from './auth/auth.guard';

export const routes: Routes = [
    { path: '', component: Welcome },
    { path: 'login', component: Login },
    { path: 'signup', component: Signup },
    { path: 'training', component: Training, canActivate: [AuthGuard] }
];
