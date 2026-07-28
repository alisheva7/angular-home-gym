import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { MaterialModule } from '../material.module';
import { NewTraining } from "../new-training/new-training";
import { PastTraining } from "../past-training/past-training";
import { CurrentTraining } from "../current-training/current-training";
import { TrainingService } from './training.service';

@Component({
  selector: 'app-training',
  imports: [MaterialModule, NewTraining, PastTraining, CurrentTraining],
  templateUrl: './training.html',
  styleUrl: './training.css',
})
export class Training implements OnInit {

  onGoingTraining: boolean = false;

  constructor(private trainingService: TrainingService, private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.trainingService.exeSelectedSub.subscribe({
      next: (exe) => {
        if (exe) {
          this.onGoingTraining = true;
          this.cdr.detectChanges();
        } else {
          this.onGoingTraining = false;
        }
      }
    })
  }

}
