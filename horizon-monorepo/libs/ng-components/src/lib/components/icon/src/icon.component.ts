import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Icon } from '../../../models/icons.enum';
import { NgClass } from '@angular/common';

@Component({
  selector: 'lely-icon',
  imports: [NgClass],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <i
      [ngClass]="[
        'lely-icon-' + icon,
        size === 'sm' ? 'lely-icon--small' : '',
        inverted ? 'lely-icon--inverted': '' 
      ]">
    </i>
  `
})
export class IconComponent {
  @Input() icon: Icon = Icon.Question_mark
  @Input() size: 'sm' | 'normal' = 'normal';
  @Input() inverted: boolean = false;
}
