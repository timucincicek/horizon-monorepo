import {applicationConfig, Meta, moduleMetadata, StoryObj} from '@storybook/angular';
import {withActions} from '@storybook/addon-actions/decorator';

import {AppPageTemplate} from './app-page.template';
import {MainNavigationItems} from '../../../tokens/navigation/main-navigation/main-navigation-items.token';
import {Icon} from '../../../models/icons.enum';
import {NavigationLinkItems} from '../../../models/navigation-link-items.model';
import {MainNavigationControls} from '../../../tokens/navigation/main-navigation/main-navigation-controls.token';
import {ContextMenuRoot} from '../../../tokens/navigation/context-menu/root.token';
import {provideRouter} from '@angular/router';
import {Component} from '@angular/core';
import {ContextMenuItems} from '../../../tokens/navigation/context-menu/module.token';

@Component({
  selector: 'sb-target',
  template: ''
})
class RouteTarget {
}

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
const meta: Meta<AppPageTemplate> = {
  title: 'Templates/App Page',
  component: AppPageTemplate,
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
        {
          provide: MainNavigationItems,
          useValue: [
            {leadingIcon: Icon.Farm, label: 'Farm'},
            {leadingIcon: Icon.Milk, label: 'Milking'},
            {leadingIcon: Icon.Feed, label: 'Feeding'},
            {leadingIcon: Icon.Reproduction_Check, label: 'Reproduction'},
            {leadingIcon: Icon.Health_Report, label: 'Health'},
          ] as NavigationLinkItems
        },
        {
          provide: MainNavigationControls,
          useValue: [
            {leadingIcon: Icon.Alarm, label: 'Alarms'},
            {leadingIcon: Icon.Manage, label: 'Manage'},
            {leadingIcon: Icon.Question_mark, label: 'Help'},
            {leadingIcon: Icon.Apps, label: 'Apps'},
          ] as NavigationLinkItems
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
type Story = StoryObj<AppPageTemplate>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Primary: Story = {
  parameters: {
    layout: 'fullscreen'
  }
};
