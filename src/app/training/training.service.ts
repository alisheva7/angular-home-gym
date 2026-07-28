import { Injectable } from "@angular/core";
import { Exercise } from "./exercise.model";
import { Observable, Subject } from "rxjs";
import { collection, collectionData, Firestore } from "@angular/fire/firestore";
import { addDoc } from "firebase/firestore";
import { getAuth } from 'firebase/auth';

@Injectable({
    providedIn: 'root'
})
export class TrainingService {

    private selectedExe: Exercise | null;
    exeSelectedSub = new Subject<Exercise | null>();
    exercisesChanged = new Subject<Exercise[] | null>();
    historyExes: Exercise[] = [
        {
            id: '1',
            name: 'بارفیکس',
            duration: 30,
            calories: 50,
            date: new Date(),
            state: 'canceled'
        }, {
            id: '2',
            name: 'پرس پا',
            duration: 180,
            calories: 15,
            date: new Date(),
            state: 'completed'
        }
    ];

    private allExercises: Exercise[] = []
    hisExercisesSub = new Subject<Exercise[]>();

    constructor(private db: Firestore) { }

    fetchAllExercises() {
        collectionData(collection(this.db, 'exercises'), { idField: 'id' }).subscribe({
            next: (exercises) => {
                this.allExercises = exercises as Exercise[];
                this.exercisesChanged.next(this.allExercises);
            }
        });
    }

    startExercise(selectedID: string) {
        this.selectedExe = this.allExercises.find(exe => exe.id === selectedID)!;
        console.log({ ...this.selectedExe });
        this.exeSelectedSub.next({ ...this.selectedExe });
    }

    getSelectedExercise() {
        return { ...this.selectedExe };
    }

    completedExe() {

        this.addDataToDatabase({ ...this.selectedExe!, date: new Date(), state: 'completed' });

        this.selectedExe = null;
        this.exeSelectedSub.next(null);
    }

    canceledExe(progress: number) {
        this.addDataToDatabase({ ...this.selectedExe!, date: new Date(), state: 'canceled', duration: (this.selectedExe?.duration! * progress) / 100, calories: (this.selectedExe?.calories! * progress) / 100 })

        this.selectedExe = null;
        this.exeSelectedSub.next(null);
    }

    fetchCompletedOrCanceledExe() {
        const coll = collection(this.db, 'finishedExercises');
        (collectionData(coll, { idField: 'id' }) as Observable<Exercise[]>).subscribe({
            next: (hisExercises) => {
                this.hisExercisesSub.next(hisExercises);
            }
        })
    }

    addDataToDatabase(didExercise: Exercise) {
        addDoc(
            collection(this.db, 'finishedExercises'),
            didExercise
        );
    }

}