import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { MaterialPersianDateAdapter, PERSIAN_DATE_FORMATS } from './persian-dateadapter';
import { MaterialModule } from './material.module';
import { Header } from "./navigation/header/header";
import { SidenavList } from "./navigation/sidenav-list/sidenav-list";
import { MatPaginatorIntl } from '@angular/material/paginator';
import { PersianTranslatePaginatorModule } from './past-training/persian-translate.module';
import { Footer } from "./navigation/footer/footer";
import { Observable } from 'rxjs';
import { TrainingService } from './training/training.service';


@Component({
  selector: 'app-root',
  imports: [MaterialModule, SidenavList, Header, RouterOutlet, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css',
  providers: [
    { provide: DateAdapter, useClass: MaterialPersianDateAdapter, deps: [MAT_DATE_LOCALE] },
    { provide: MAT_DATE_FORMATS, useValue: PERSIAN_DATE_FORMATS },
    { provide: MatPaginatorIntl, useClass: PersianTranslatePaginatorModule }
  ]
})
export class App implements OnInit {
  protected readonly title = signal('Dovomi');
  isShowSidenav: boolean = false;
  exercises: Observable<any>;

  constructor() { }

  ngOnInit(): void {
  }

  toggleSidenav() {
    this.isShowSidenav = !this.isShowSidenav;
  }
}
