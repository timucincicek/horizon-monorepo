import type {Meta, StoryObj} from '@storybook/angular';
import {withActions} from '@storybook/addon-actions/decorator';
import {ChipComponent} from './chip.component';
import {fn} from '@storybook/test';

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories
const meta: Meta<ChipComponent> = {
  title: 'Components/Chip',
  component: ChipComponent,
  tags: ['autodocs'],
  parameters: {
    actions: {
      handles: ['click', 'selected', 'change'],
    },
  },
  argTypes: {
    disabled: { table: { category: 'component' } },
    inverse: { table: { category: 'component' } },
    label: {
      table: { category: 'component' },
    },
    type: {
      table: { category: 'component' },
      control: {
        type: 'radio',
        labels: {
          undefined: 'Not set',
        }
      },
      options: [undefined, 'dismissible', 'selectable']
    },
    dense: { table: { category: 'ui-container' }}
  } as any,
  args: {
    label: 'Label',
    type: undefined,
    disabled: false
  },
  decorators: [withActions]
 };

export default meta;
type Story = StoryObj<ChipComponent>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Chip: Story = {

  parameters: {
    dense: false
  },
  args: {
    label: 'Label',
    dense: false,
    disabled: false,
    inverse: false
  } as any,
  render: (args: any) => ({
    template: `
        ${args.dense ? '<div class="ui--dense">' : ''}
        <lely-chip [label]="'${args.label}'"
            (change)="fn()"
            ${args.inverse ? 'inverse' : ''}
            ${args.disabled ? 'disabled' : ''}
            ${args.type ? `type="${args.type}"` : ''}
        />
        ${args.dense ? '</div>' : ''}
    `,
    props: args
  })

};
