import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { MaterialModule } from '../material.module';
import { MatDialog } from '@angular/material/dialog';
import { StopTraining } from './stop-training/stop-training';
import { TrainingService } from '../training/training.service';

@Component({
  selector: 'app-current-training',
  imports: [MaterialModule],
  templateUrl: './current-training.html',
  styleUrl: './current-training.css',
})
export class CurrentTraining implements OnInit {

  progress: number = 0;
  intervalID: any;
  selectedExeTitle: any;

  constructor(private dialog: MatDialog, private trainingService: TrainingService) { }

  ngOnInit() {
    this.startOrresumeTraining();
    this.selectedExeTitle = this.trainingService.getSelectedExercise().name;
  }

  startOrresumeTraining() {
    const increament = (this.trainingService.getSelectedExercise().duration! / 100) * 1000;
    this.intervalID = setInterval(() => {
      this.progress += 1;

      if (this.progress >= 100) {
        this.trainingService.completedExe();
        clearInterval(this.intervalID);
      }

    }, increament);
  }

  onStop() {
    clearInterval(this.intervalID);
    const dialogRes = this.dialog.open(StopTraining, {
      data: {
        progress: this.progress
      }
    });

    dialogRes.afterClosed().subscribe((res) => {
      if (res) {
        this.trainingService.canceledExe(this.progress);
      } else {
        this.startOrresumeTraining();
      }
    })
  }

}
