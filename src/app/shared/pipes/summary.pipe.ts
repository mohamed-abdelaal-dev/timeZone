import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  standalone: false,
  name: 'summary',
})
export class SummaryPipe implements PipeTransform {
  transform(value: any, limit?: number): any {
    if (!value) return null;
    if (value.length <= 20) {
      return value;
    } else {
      let actualLimit = limit ? limit : 100;
      return value.substr(0, actualLimit) + '....';
    }
  }
}
