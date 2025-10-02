import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'capitalizeFirstWord',
})
export class CapitalizeFirstWordPipe implements PipeTransform {
  transform(value: unknown, ...args: unknown[]): string {
    if (!value || typeof value !== 'string') return '';

    const cleaned = value.replace(/^_+/, '').replace(/_/g, ' ').trim();

    if (cleaned.toLowerCase() === 'REGISTRATION DOCUMENTS'.toLowerCase()) {
      return 'Reg. doc';
    }

    if (cleaned.toLowerCase() === 'OTHER'.toLowerCase()) {
      return 'Invoice';
    }

    const words = cleaned.split(/\s+/);
    if (words.length === 0) return '';

    const [first, ...rest] = words;
    const capitalizedFirst =
      first.charAt(0).toUpperCase() + first.slice(1).toLowerCase();
    const lowercasedRest = rest.map((word) => word.toLowerCase());

    return [capitalizedFirst, ...lowercasedRest].join(' ');
  }
}
