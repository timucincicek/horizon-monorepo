import type { Meta, StoryObj } from '@storybook/angular';

import { CardComponent } from './card.component';

const meta: Meta<CardComponent> = {
  title: 'Layout/Card',
  component: CardComponent,
  tags: ['autodocs'],
  argTypes: {
    borderless: {
      control: {
        type: 'radio',
        labels: {
          undefined: 'No attribute',
          '': 'Just attribute'
        }
      },
      options: [undefined, '', true, false],
      table: {
        defaultValue: {
          summary: 'true'
        },
        type: {
          summary: 'Indicate if the border is turned on or off.'
        }
      }
    },
    title: {
      control: {
        type: 'text'
      }
    },
    // @ts-ignore
    content: {
      control: {
        type: 'boolean',
      },
      table: {
        name:{
            summary: 'Content off/on'
        },
        type: {
          summary: 'Turn content off/onn.'
        }
      }
    }
  },
  args: {
    borderless: undefined,
    // @ts-ignore
    content: false
  }
};

export default meta;
type Story = StoryObj<CardComponent>;

const section = `
  <section>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean viverra ultrices tellus eu eleifend.
      Pellentesque finibus lorem et ipsum ornare condimentum. Aliquam vitae blandit tortor. Mauris urna purus,
      bibendum eu ipsum ac, luctus aliquet tortor. Nulla eget ipsum tortor. Maecenas blandit est non est efficitur
      varius. Nullam tristique ex id leo aliquet ultricies. Nulla at massa dignissim, rhoncus enim vitae,
      fringilla mauris.
  </section>
`;

export const Primary: Story = {
  render: (args: any) => ({
    props: args,
    template: `
      <lely-card
        ${args.borderless ? `[borderless]="${args.borderless}"` : args.borderless ==='' ? 'borderless' : ''}
        [title]="title"
        class="applied extra classes">
        ${args.content ? section : ''}

      </lely-card>
    `
  }),

};
