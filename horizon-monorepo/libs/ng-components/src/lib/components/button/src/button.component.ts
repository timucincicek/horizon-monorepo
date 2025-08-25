import {
  ChangeDetectionStrategy,
  Component,
  computed,
  Input,
  input,
} from '@angular/core';
import { NgClass, NgTemplateOutlet } from '@angular/common';
import { IconComponent, Icon } from '../../icon/public-api';

@Component({
  standalone: true,
  selector: 'lely-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgClass, IconComponent, NgTemplateOutlet],
  templateUrl: './button.component.html',
})
export class ButtonComponent {
  variant = input<'primary' | 'secondary' | 'tertiary'>();
  isInverted = input<boolean>(false);
  fullWidth = input<boolean>(false);
  isDense = input<boolean>(false);
  iconOnly = input<boolean>(false);
  iconLeading = input<boolean>(false);
  iconTrailing = input<boolean>(false);
  icon = input<Icon>(Icon.Account);
  isDisabled = input<boolean>(false);
  label = input<string>('');
  iconButton = input<boolean>(false);

  classList = computed(() => {
    const list = [`button--${this.variant()}`];
    if (this.isInverted()) {
      list.push(`button--${this.variant()}-inverse`);
    }
    if (this.fullWidth()) {
      list.push('button--full');
    }
    if (this.isDense()) {
      list.push('button--dense');
    }
    return list;
  });

  showLeading = computed(() => {
    return this.iconLeading() ?? false;
  });

  showTrailing = computed(() => {
    return this.iconTrailing() ?? false;
  });

  showLabel = computed(() => !this.iconOnly());
}
