import { ChangeDetectionStrategy, Component, Input, Signal, computed, input } from '@angular/core';
import { BadgeComponent } from '../../public-api';
import { IconComponent, Icon } from '../../public-api';
import { Accent, BadgeType } from '@horizon/ng-components';

@Component({
  selector: 'lely-list-item',
  standalone: true,
  imports: [BadgeComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './list-item.component.html',
})
export class ListItemComponent {
  @Input() count: number | undefined = 0;
  @Input() trailingIcon = false;
  @Input() title = '';
  badgeType = input<BadgeType>('neutral');
  accentType = input<Accent>();
  readonly Icon = Icon;
}
