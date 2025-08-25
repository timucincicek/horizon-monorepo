import {Icon} from './icons.enum';

export interface NavigationLinkItemModel {
  label: string;
  i18nLabel: string;
  leadingIcon?: Icon;
  trailingIcon?: Icon;
  routerLink: string;
}
