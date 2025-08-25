import {ChangeDetectionStrategy, Component, Optional} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {ContextMenuItems} from '../../../tokens/navigation/context-menu/module.token';
import {ContextMenuService} from '../../navigation/context-menu/src/context-menu.service';

@Component({
  changeDetection:ChangeDetectionStrategy.OnPush,
  selector: 'lely-module-root',
  imports: [
    RouterOutlet
  ],
  template: '<router-outlet />'
})
export class ModuleRoot {
  constructor(
    contextMenu: ContextMenuService,
    @Optional() contextMenuItems: ContextMenuItems
  ) {
    contextMenu.items.set(contextMenuItems);
  }
}
