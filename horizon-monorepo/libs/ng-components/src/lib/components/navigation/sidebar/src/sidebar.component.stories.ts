import {Meta, moduleMetadata, StoryObj} from '@storybook/angular';

import {SidebarComponent} from './sidebar.component';
import {Icon} from '../../../../models/icons.enum';
import {MainNavigationItems} from '../../../../tokens/navigation/main-navigation/main-navigation-items.token';
import {NavigationLinkItems} from '../../../../models/navigation-link-items.model';
import {MainNavigationControls} from '../../../../tokens/navigation/main-navigation/main-navigation-controls.token';
import {LoggedInUserDetails} from '../../../../tokens/user/user-details.token';
import {UserDetails} from '../../../../models/user-details.model';



// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
const meta: Meta<SidebarComponent> = {
  title: 'Navigation/Sidebar',
  component: SidebarComponent,
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj<SidebarComponent>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Horizon: Story = {
  render: () => ({
    template: `
      <div style="width: 1024px; height: 768px;">
        <lely-sidebar />
      </div>
    `
  }),
  decorators: [
    moduleMetadata({
      providers: [
        {
          provide: LoggedInUserDetails,
          useValue: {
            id: '',
            name: 'Lely Farm User',
            avatar: '/TX-Longhorn.png'
          } as UserDetails
        },
        {
          provide: MainNavigationItems,
          useValue: [
            { leadingIcon: Icon.Farm, label: 'Farm' },
            { leadingIcon: Icon.Milk, label: 'Milking' },
            { leadingIcon: Icon.Feed, label: 'Feeding' },
            { leadingIcon: Icon.Reproduction_Check, label: 'Reproduction' },
            { leadingIcon: Icon.Health_Report, label: 'Health' },
          ] as NavigationLinkItems
        },
        {
          provide: MainNavigationControls,
          useValue: [
            { leadingIcon: Icon.Alarm, label: 'Alarms' },
            { leadingIcon: Icon.Manage, label: 'Manage' },
            { leadingIcon: Icon.Question_mark, label: 'Help' },
            { leadingIcon: Icon.Apps, label: 'Apps' },
          ] as NavigationLinkItems
        }
      ]
    })
  ]
};
