import { Component, Inject } from "@angular/core";
import { MatDialogActions, MatDialogClose, MatDialogContent, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { MaterialModule } from "../../material.module";

@Component({
    selector: 'app-stop-training',
    templateUrl: './stop-training.html',
    styles: [`
        #stop-training{
            padding: 30px;
        }
        `],
    imports: [MatDialogActions, MatDialogClose, MatDialogContent, MaterialModule]
})

export class StopTraining {

    constructor(@Inject(MAT_DIALOG_DATA) public passedData: any) { }

}