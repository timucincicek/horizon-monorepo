import { Component, input, Input } from '@angular/core';
import { ButtonComponent, CardComponent, DividerComponent, Icon, IconComponent } from '@horizon/ng-components';

@Component({
  standalone: true,
  selector: 'widget',
  imports: [IconComponent, CardComponent, ButtonComponent, DividerComponent],
  templateUrl: './widget.html',
})
export class WidgetComponent {
  @Input() title: string = '';
  @Input() icon: Icon = Icon.Information;
  count = input<number>();
  readonly Icon = Icon;
}
