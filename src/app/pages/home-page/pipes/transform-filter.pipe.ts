import { Pipe, PipeTransform } from '@angular/core';
import { RECORD_STATUSES_LABELS } from '../../../shared/constants/app.constants';

@Pipe({
  name: 'transformFilter',
})
export class TransformFilterPipe implements PipeTransform {
  private statusMap: Record<string, string> = RECORD_STATUSES_LABELS;

  transform(value: string, ...args: unknown[]): string {
    if (!value) return '';
    return this.statusMap[value] || value;
  }
}
