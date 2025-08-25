import {Meta, StoryObj} from '@storybook/angular';

import {SidebarLinkComponent} from './sidebar-link.component';
import {iconType} from '../../../../../../../.storybook/arg-types/icon-type';

const meta: Meta<SidebarLinkComponent> = {
  title: 'Navigation/Sidebar : Link',
  component: SidebarLinkComponent,
  tags: ['autodocs'],
  argTypes: {
    leadingIcon: iconType,
    trailingIcon: iconType,
  }
};

export default meta;
type Story = StoryObj<SidebarLinkComponent>;

export const Sidebar: Story = {
 args: {
   label: 'Sidebar link'
 }
};
