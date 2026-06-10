import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'formatHora',
  standalone: true
})
export class FormatHoraPipe implements PipeTransform {
  transform(h: string): string {
    if (!h) return '';
    const [hh, mm] = h.split(':').map(Number);
    return `${hh % 12 || 12}:${mm.toString().padStart(2, '0')} ${hh < 12 ? 'a.m.' : 'p.m.'}`;
  }
}