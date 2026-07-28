import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { AuthService } from "./auth.service";

export const AuthGuard: CanActivateFn = () => {
    const authService = inject(AuthService);
    const router = inject(Router);

    return authService.isAuth()
        ? true
        : router.createUrlTree(['/login']);
};


// Route
// { path: 'training', component: Training, canActivate: [AuthGuard] }