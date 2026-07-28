import { Injectable } from "@angular/core";
import { AuthData } from "./auth.model";
import { User } from "./user.model";
import { Subject } from "rxjs";
import { Router } from "@angular/router";
import { Auth } from "@angular/fire/auth";
import { createUserWithEmailAndPassword } from '@angular/fire/auth';
import { signInWithEmailAndPassword } from "firebase/auth";
import { MatSnackBar } from "@angular/material/snack-bar";
import { UIService } from "../shared/ui.service";

@Injectable({
    providedIn: 'root'
})
export class AuthService {

    constructor(private router: Router, private auth: Auth, private snackbar: MatSnackBar, private uiService: UIService) { }

    authChange = new Subject<boolean>();
    private user: User | null;

    registerUser(authData: AuthData) {
        // this.user = {
        //     userID: Math.round(Math.random() * 10000).toString(),
        //     email: authData.email,
        //     password: authData.password
        // };
        this.uiService.loadingState.next(true);
        createUserWithEmailAndPassword(this.auth, authData.email, authData.password)
            .then((res) => {
                this.uiService.loadingState.next(false);
                this.successfullAuth();
            })
            .catch((err) => {
                this.uiService.loadingState.next(false);
                this.snackbar.open(err, '', {
                    duration: 7000,
                    horizontalPosition: 'center',
                    verticalPosition: 'top'
                })
                this.failfullAuth();
            });
    }

    loginUser(authData: AuthData) {
        // this.user = {
        //     userID: Math.round(Math.random() * 10000).toString(),
        //     email: authData.email,
        //     password: authData.password
        // };
        this.uiService.loadingState.next(true);
        signInWithEmailAndPassword(this.auth, authData.email, authData.password)
            .then(() => {
                this.uiService.loadingState.next(false);
                this.successfullAuth();
            })
            .catch((err) => {
                this.uiService.loadingState.next(false);
                this.snackbar.open(err, '', {
                    duration: 7000,
                    horizontalPosition: 'center',
                    verticalPosition: 'top'
                })
                this.failfullAuth();
            });
    }

    logoutUser() {
        this.auth.signOut();
        this.user = null;
        this.authChange.next(false);
        this.router.navigate(['login']);
    }

    getUserData() {
        return { ...this.user };
    }

    isAuth() {
        return this.auth.currentUser != null;
    }

    private successfullAuth() {
        console.log('Login successful');
        this.authChange.next(true);
        this.router.navigate(['training']);
    }

    private failfullAuth() {
        this.authChange.next(false);
        this.router.navigate(['signup']);
    }

}