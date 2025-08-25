import {ChangeDetectionStrategy, Component, HostBinding, Inject, Optional} from '@angular/core';
import {DividerComponent} from '../../../divider/src/divider.component';
import {SidebarLinkComponent} from './sub-components/link/sidebar-link.component';
import {Icon} from '../../../../models/icons.enum';
import {UserMenuSidebarComponent} from './sub-components/user-menu/user-menu-sidebar.component';
import {MainNavigationItems} from '../../../../tokens/navigation/main-navigation/main-navigation-items.token';
import {NavigationLinkItems} from '../../../../models/navigation-link-items.model';
import {NgForOf} from '@angular/common';
import {MainNavigationControls} from '../../../../tokens/navigation/main-navigation/main-navigation-controls.token';

@Component({
  selector: 'lely-sidebar',
  templateUrl: './sidebar.component.html',
  changeDetection:ChangeDetectionStrategy.OnPush,
  imports: [
    DividerComponent,
    SidebarLinkComponent,
    UserMenuSidebarComponent,
    NgForOf
  ],
  host: {
    class: 'sidebar'
  }
})
export class SidebarComponent {
  protected readonly Icons = Icon;

  @HostBinding('class.sidebar--collapsed')
  collapsed = true;

  constructor(
    @Optional() @Inject(MainNavigationItems) public navigationItems: NavigationLinkItems = [],
    @Optional() @Inject(MainNavigationControls) public navigationControls: NavigationLinkItems = []
  ) {}
  toggleCollapse = () => this.collapsed = !this.collapsed;
}
