// src/stories/input.stories.ts
import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { CommonModule } from '@angular/common';
import { InputComponent } from './input.component';

const meta: Meta<InputComponent> = {
  title: 'Forms/Input',
  component: InputComponent,
  decorators: [
    moduleMetadata({
      imports: [CommonModule, InputComponent],
    }),
  ],
  argTypes: {
    label: { control: 'text' },
    placeholder: { control: 'text' },
    isDisabled: { control: 'boolean' },
    isInvalid: { control: 'boolean' },
    isHelperTextVisible: { control: 'boolean' },
    onInput: { action: 'input' },
    onChangeOutput: { action: 'change' },
  },
  args: {
    label: 'Name',
    placeholder: 'Enter your name',
    isDisabled: false,
    isInvalid: false,
    isHelperTextVisible: false,
  },
};
export default meta;

type Story = StoryObj<InputComponent>;

export const Default: Story = {
  args: {
    label: 'Name',
    placeholder: 'Enter your name',
  },
};

export const Disabled: Story = {
  args: {
    ...Default.args,
    isDisabled: true,
  },
};

export const Invalid: Story = {
  args: {
    ...Default.args,
    isInvalid: true,
  },
};

export const WithHelperText: Story = {
  args: {
    ...Default.args,
    isHelperTextVisible: true,
  },
};
