/* import type { Meta, StoryObj } from '@storybook/angular';
import { withActions } from '@storybook/addon-actions/decorator';
import { CheckboxComponent } from './checkbox.component';

const meta: Meta<CheckboxComponent> = {
  title: 'components/Checkbox',
  component: CheckboxComponent,
  tags: ['autodocs'],
  parameters: {
    actions: {
      handles: ['checkedChange'],
    },
  },
  argTypes: {
    id: { control: 'text' },
    label: { control: 'text' },
    isPartial: { control: 'boolean' },
    isDisabled: { control: 'boolean' },
    isDense: { control: 'boolean' },
    isChecked: { control: 'boolean' },
  },
  decorators: [withActions],
};

export default meta;
type Story = StoryObj<CheckboxComponent>;

export const Default: Story = {
  args: {
    id: 'checkbox-1',
    label: 'Checkbox Label',
    isPartial: false,
    isDisabled: false,
    isDense: false,
    isChecked: false,
  },
};
 */