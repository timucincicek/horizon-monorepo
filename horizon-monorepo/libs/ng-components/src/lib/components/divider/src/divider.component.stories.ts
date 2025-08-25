import type {Meta, StoryObj} from '@storybook/angular';
import {DividerComponent} from './divider.component';

const meta: Meta<DividerComponent> = {
  title: 'components/Divider',
  component: DividerComponent,
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: {
        type: 'radio',
        labels: {
          undefined: '-'
        }
      },
      options: [undefined, 'horizontal', 'vertical'],
    },
    weight: {
      control: {
        type: 'inline-radio',
        labels: {
          undefined: '-'
        }
      },
      options: [undefined, 1, 2, 3]
    },
    inverse: {
      control: {
        type: 'boolean',
      }
    }
  }
};

export default meta;
type Story = StoryObj<DividerComponent>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Divider: Story = {};
