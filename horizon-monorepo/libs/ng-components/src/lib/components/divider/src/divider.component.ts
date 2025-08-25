import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'lely-divider',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  host: {
    role: 'separator',
    class: 'divider',
    '[attr.aria-orientation]': 'orientation',
    '[class.divider]': 'true',
    '[class.divider--vertical]': 'orientation === "vertical"',
    '[class.divider--horizontal]': 'orientation === "horizontal"',
    '[class.divider--1]': 'weight === 1',
    '[class.divider--2]': 'weight === 2',
    '[class.divider--3]': 'weight === 3',
    '[class.divider--inverse]': 'inverse',
  },
  template: ''
})
export class DividerComponent {
  @Input() orientation: 'vertical' | 'horizontal' = 'horizontal';
  @Input() weight: 0 | 1 | 2 | 3 = 0;
  @Input() inverse = false;
}
