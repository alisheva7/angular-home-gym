import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { TrainingService } from '../training/training.service';
import { MaterialModule } from '../material.module';
import { DecimalPipe } from '@angular/common';
import { PersianDatePipe } from "../pipes/persian-date.pipe";
import { TranslationPipe } from "../pipes/translation-pipe";
import { MatTableDataSource } from '@angular/material/table';
import { Exercise } from '../training/exercise.model';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';

@Component({
  selector: 'app-past-training',
  imports: [MaterialModule, DecimalPipe, PersianDatePipe, TranslationPipe],
  templateUrl: './past-training.html',
  styleUrl: './past-training.css',
})
export class PastTraining implements OnInit, AfterViewInit {

  displayedColumns: string[] = ['name', 'duration', 'calories', 'date', 'state'];
  dataSource = new MatTableDataSource<Exercise>;
  @ViewChild(MatSort) sort: MatSort;
  @ViewChild(MatPaginator) paginator: MatPaginator;

  constructor(private trainingService: TrainingService) { }

  ngOnInit() {
    this.trainingService.fetchCompletedOrCanceledExe();
    this.trainingService.hisExercisesSub.subscribe({
      next: (hisExercises: Exercise[]) => {
        this.dataSource.data = hisExercises;
      }
    })
  }

  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

}
