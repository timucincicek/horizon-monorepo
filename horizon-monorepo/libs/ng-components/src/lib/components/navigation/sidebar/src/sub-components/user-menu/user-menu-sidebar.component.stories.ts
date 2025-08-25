import type {Meta, StoryObj} from '@storybook/angular';

import {UserMenuSidebarComponent} from './user-menu-sidebar.component';

const meta: Meta<UserMenuSidebarComponent> = {
  title: 'Navigation/Sidebar : User menu',
  component: UserMenuSidebarComponent,
  tags: ['autodocs']
};

export default meta;
type Story = StoryObj<UserMenuSidebarComponent>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const UserMenu: Story = {
};
