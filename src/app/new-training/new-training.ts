import { Component, EventEmitter, OnDestroy, OnInit, Output } from '@angular/core';
import { MaterialModule } from '../material.module';
import { TrainingService } from '../training/training.service';
import { Exercise } from '../training/exercise.model';
import { FormsModule, NgForm } from '@angular/forms';
import { Firestore, collection, collectionData } from '@angular/fire/firestore';
import { map, Observable, Subscription } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { duration } from 'jalali-moment';

@Component({
  selector: 'app-new-training',
  imports: [MaterialModule, FormsModule],
  templateUrl: './new-training.html',
  styleUrl: './new-training.css',
})
export class NewTraining implements OnInit, OnDestroy {

  @Output() startTrainingEvent = new EventEmitter<void>();
  exercises: Exercise[];
  exercisesSubscription: Subscription;

  constructor(private trainingService: TrainingService, private db: Firestore) { }

  ngOnInit() {
    this.exercisesSubscription = this.trainingService.exercisesChanged.subscribe({
      next: (exercises) => {
        this.exercises = exercises!;
      }
    })
    this.trainingService.fetchAllExercises();
  }

  ngOnDestroy(): void {
    this.exercisesSubscription.unsubscribe();
  }

  onStartTraining(form: NgForm) {
    this.trainingService.startExercise(form.value.exercise);
  }

}
