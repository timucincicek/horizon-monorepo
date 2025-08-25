import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Icon } from '../../../../../../models/icons.enum';
import { RouterLink } from '@angular/router';

@Component({
  changeDetection:ChangeDetectionStrategy.OnPush,
  imports:[RouterLink],
  selector: 'lely-sidebar-link',
  templateUrl: './sidebar-link.component.html'
})
export class SidebarLinkComponent {
  @Input() label: string = '';
  @Input() hideLabel: boolean = false;
  @Input() leadingIcon!: Icon | undefined;
  @Input() trailingIcon!: Icon | undefined;
  @Input() routerLink!:string;
}
