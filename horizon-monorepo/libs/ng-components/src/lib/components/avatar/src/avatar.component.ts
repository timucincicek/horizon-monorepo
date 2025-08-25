import {ChangeDetectionStrategy, Component, HostBinding, Input} from '@angular/core';
import {Icon} from '../../icon/public-api';
import {AvatarSize} from '../../../models/avatar-size.enum';

@Component({
  selector: 'lely-avatar',
  changeDetection:ChangeDetectionStrategy.OnPush,
  templateUrl: './avatar.component.html',
  host: {
    class: `avatar sizeClass`
  }
})
export class AvatarComponent {
  @HostBinding(`class.avatar--${AvatarSize.LG}`) get sizeLG(): boolean { return this.size === AvatarSize.LG };
  @HostBinding(`class.avatar--${AvatarSize.MD}`) get sizeMD(): boolean { return this.size === AvatarSize.MD };
  @HostBinding(`class.avatar--${AvatarSize.SM}`) get sizeSM(): boolean { return this.size === AvatarSize.SM };
  @HostBinding(`class.avatar--${AvatarSize.XS}`) get sizeXS(): boolean { return this.size === AvatarSize.XS };

  @Input() icon: Icon | undefined;
  @Input() image: string | undefined;
  @Input() initials: string | undefined;
  @Input() size: AvatarSize | undefined;
}
