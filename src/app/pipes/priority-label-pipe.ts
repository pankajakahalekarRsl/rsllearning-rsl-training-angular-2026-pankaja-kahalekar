import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'priorityLabel',
  standalone: true,
})
export class PriorityLabelPipe implements PipeTransform {
  transform(priority: number): string {
    switch (priority) {
      case 1:
        return 'High Priority';

      case 2:
        return 'Medium Priority';

      case 3:
        return 'Low Priority';

      default:
        return `Unknown - ${priority}`;
    }
  }
}
