import {configureComponentModule} from '@lely/jest';
import {Component, Signal, signal} from '@angular/core';
import {RouterModule} from '@angular/router';
import {AppPageTemplate} from './app-page.template';
import {ContextMenuItems} from '../../../tokens/navigation/context-menu/module.token';
import {ContextMenuRoot} from '../../../tokens/navigation/context-menu/root.token';
import {ContextMenuService} from '../../../components/navigation/context-menu/src/context-menu.service';

@Component({
  selector: 'sb-target',
  template: ''
})
class RouteTarget {}

describe('Context menu component', () => {
  let component: AppPageTemplate;
  let element: HTMLElement;
  let items$: Signal<ContextMenuItems>;

  beforeEach(async () => {
    items$ = signal({
      label: 'Context Menu',
      routerLink: 'context',
      children: [{
        label: 'First Item',
        routerLink: 'context/first'
      }, {
        label: 'Second Item',
        routerLink: 'context/second'
      }]
    });
    ({ component, element } = await configureComponentModule(AppPageTemplate, {
      providers: [{
        provide: ContextMenuRoot,
        useValue: {
          label: 'Jest Test'
        }
      }, {
        provide: ContextMenuService,
        useValue: {
          items: items$
        }
      }],
      imports: [
        RouterModule.forRoot([])
      ]
    }));
  });

  it('can be compiled', () => {
    expect(component).toBeDefined()
  });
});
