import { Pipe, PipeTransform } from '@angular/core';

/** Keeps the items that have any value containing the search term. */
@Pipe({ name: 'filter', standalone: false })
export class FilterPipe implements PipeTransform {
  transform(items: any[] | null | undefined, term: string): any[] {
    if (!items) return [];
    const query = (term ?? '').toString().toLowerCase();
    if (!query) return items;
    const matches = (value: unknown): boolean =>
      value !== null && typeof value === 'object'
        ? Object.values(value).some(matches)
        : String(value).toLowerCase().includes(query);
    return items.filter(matches);
  }
}
