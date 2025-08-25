import { NgClass } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, EventEmitter, input, Output } from '@angular/core';
import { BadgeComponent, Icon, IconComponent } from '../../public-api';
import { BadgeType } from '@horizon/ng-components';

@Component({
  selector: 'lely-tile',
  imports: [BadgeComponent, IconComponent, NgClass],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './tile.component.html',
  host: {
    class: 'tile',
  }
})
export class TileComponent {
  accent = input<'warning' | 'context' | 'advice' | 'success' | 'error'>();
  badgeType = input<BadgeType>('information');
  icon = input<Icon>(Icon.Information);
  isDense = input<boolean>(false);
  count = input<number>(0);
  title = input<string>('');
  accentClass = computed(() => this.accent() ? ['tile__accent', `tile__accent--${this.accent()}`] : []);
  @Output() tileClick = new EventEmitter();
}


