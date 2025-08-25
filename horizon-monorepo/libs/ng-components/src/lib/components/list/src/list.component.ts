import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'lely-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './list.component.html'
})
export class ListComponent {}
