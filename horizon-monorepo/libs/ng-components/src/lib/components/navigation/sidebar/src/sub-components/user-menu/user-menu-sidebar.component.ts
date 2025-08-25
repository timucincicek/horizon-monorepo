import {ChangeDetectionStrategy, Component, Inject, Optional} from '@angular/core';
import {AvatarComponent} from '../../../../../avatar/src/avatar.component';
import {AvatarSize} from '../../../../../../models/avatar-size.enum';
import {UserDetails} from '../../../../../../models/user-details.model';
import {Icon} from '../../../../../../models/icons.enum';
import {LoggedInUserDetails} from '../../../../../../tokens/user/user-details.token';

@Component({
  changeDetection:ChangeDetectionStrategy.OnPush,
  selector: 'lely-sidebar--user-menu',
  templateUrl: './user-menu-sidebar.component.html',
  imports: [
    AvatarComponent
  ]
})
export class UserMenuSidebarComponent {
  protected readonly AvatarSize = AvatarSize;
  protected readonly Icons = Icon;

  get initials() {
    return (this.userDetails?.name || '')
      .split(/\s/)
      .map(str => str[0])
      .join('')
  }

  constructor(
    @Optional() @Inject(LoggedInUserDetails) public userDetails: UserDetails,
  ) {}
}

