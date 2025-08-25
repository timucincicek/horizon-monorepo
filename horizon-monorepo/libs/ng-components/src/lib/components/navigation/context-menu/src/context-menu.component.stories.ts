import {applicationConfig, Meta, StoryObj} from '@storybook/angular';

import {ContextMenuComponent} from './context-menu.component';
import {provideRouter} from '@angular/router';
import {Component} from '@angular/core';
import {ContextMenuRoot} from '../../../../tokens/navigation/context-menu/root.token';
import {ContextMenuItems} from '../../../../tokens/navigation/context-menu/module.token';

@Component({
  selector: 'sb-target',
  template: ''
})
class RouteTarget {
}

const meta: Meta<ContextMenuComponent> = {
  title: 'Navigation/Context Menu',
  component: ContextMenuComponent,
  tags: ['autodocs'],
  decorators: [

    applicationConfig({
      providers: [
        {
          provide: ContextMenuRoot,
          useValue: {
            label: 'Lely Tools Container',
            routerLink: '/'
          }
        },
        {
          provide: ContextMenuItems,
          useValue: {
            label: 'Service Manager',
            routerLink: 'service-manager',
            children: [{
              label: 'Services',
              routerLink: 'service-manager/services'
            }, {
              label: 'Database',
              routerLink: 'service-manager/database'
            }]
          }
        },
        provideRouter([
          {path: 'service-manager/services', component: RouteTarget},
          {path: 'service-manager/database', component: RouteTarget}
        ])
      ]
    }),
  ]
};

export default meta;
type Story = StoryObj<ContextMenuComponent>;

export const Primary: Story = {};
