import { Pipe, PipeTransform } from "@angular/core";
import moment from 'jalali-moment';

@Pipe({
    name: 'persianDatePipe'
})

export class PersianDatePipe implements PipeTransform {

    transform(value: any): string {
        const persianDate = moment(value).locale('fa').format('YYYY/MM/DD');
        return persianDate;
    }

}