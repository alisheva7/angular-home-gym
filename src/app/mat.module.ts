import { NgModule } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";

@NgModule({
    imports: [MatCardModule, MatButtonModule, MatIconModule, MatFormFieldModule],
    exports: [MatCardModule, MatButtonModule, MatIconModule, MatFormFieldModule]
})

export class MatModule { }