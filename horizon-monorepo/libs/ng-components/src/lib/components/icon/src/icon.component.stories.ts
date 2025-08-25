import type {Meta, StoryObj} from '@storybook/angular';

import {IconComponent} from './icon.component';
import {Icon} from '../../../models/icons.enum';
import {iconType} from '../../../../.storybook/arg-types/icon-type';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
const meta: Meta<IconComponent> = {
  title: 'components/Icon',
  component: IconComponent,
  tags: ['autodocs'],
  argTypes: {
    icon: iconType
  }
};

export default meta;
type Story = StoryObj<IconComponent>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Primary: Story = {
  args: {
    icon: Icon.Arrow_Down,
  },
};
