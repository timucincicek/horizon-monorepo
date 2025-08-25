import { NgClass } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { BadgeType } from '@horizon/ng-components';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'lely-badge',
  imports: [NgClass],
  templateUrl: './badge.component.html',
})

export class BadgeComponent {
  type = input<BadgeType>('information');
  count = input<number | undefined>(0);
  displayValue = computed(() => {
    const c = this.count() ?? 0;
    return c > 99 ? '99+' : c.toString();
  }
  );
  activeClass = computed(() => `badge--${this.type()}`);
}

