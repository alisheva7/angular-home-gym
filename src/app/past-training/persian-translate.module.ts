import { Injectable } from "@angular/core";
import { MatPaginatorIntl } from "@angular/material/paginator";

@Injectable({
    providedIn: 'root'
})
export class PersianTranslatePaginatorModule extends MatPaginatorIntl {

    override itemsPerPageLabel = 'مورد در هر صفحه';
    override nextPageLabel = 'صفحه بعد';
    override previousPageLabel = 'صفحه قبل';
    override firstPageLabel = 'اولین صفحه';
    override lastPageLabel = 'آخرین صفحه';

    override getRangeLabel = (page: number, pageSize: number, length: number) => {

        const start = page * pageSize + 1;
        const end = Math.min((page + 1) * pageSize, length);
        return `${start} - ${end} از ${length}`;

    }

}