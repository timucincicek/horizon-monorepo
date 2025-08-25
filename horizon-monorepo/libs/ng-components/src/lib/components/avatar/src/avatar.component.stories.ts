import type {Meta, StoryObj} from '@storybook/angular';
import {Icon} from '../../../models/icons.enum';
import {AvatarComponent} from './avatar.component';
import {AvatarSize} from '../../../models/avatar-size.enum';

const images = [
  undefined,
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAAEnQAABJ0Ad5mH3gAAACISURBVGhD7dgxCsAgEADBMy/wCf7/k8bAlSm0kOVgB4IWYliwEFtEzPVtm/NoebT2/WLf6f5PjmUZQDOAZgDNAJoBtLbuHkeXj9t3m9P9PUI0A2gG0AygGUArH1D/Xaj3ntOaygfUP0I5lmUAzQCaAbTyAb4L0QygGUAzgGYAzYA/Y4yc3RbxAuY7JA5K+arUAAAAAElFTkSuQmCC',
  'https://b1157417.smushcdn.com/1157417/wp-content/uploads/2024/07/cow-close-up-of-dairy-cattle-825x550.jpg?lossy=1&strip=1&webp=0'
]

const meta: Meta<AvatarComponent> = {
  title: 'Components/Avatar',
  component: AvatarComponent,
  tags: ['autodocs'],
  argTypes: {
    icon: {
      // @ts-ignore
      options: Icon,
      control: 'select',
      table: {
        type: {summary: 'Enum: Icons'},
        defaultValue: {summary: 'Step'},
      },
    },
    image: {
      // @ts-ignore
      options: images,
      control: {
        type: 'select',
        labels: {
          undefined: 'Not set',
          'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAAEnQAABJ0Ad5mH3gAAACISURBVGhD7dgxCsAgEADBMy/wCf7/k8bAlSm0kOVgB4IWYliwEFtEzPVtm/NoebT2/WLf6f5PjmUZQDOAZgDNAJoBtLbuHkeXj9t3m9P9PUI0A2gG0AygGUArH1D/Xaj3ntOaygfUP0I5lmUAzQCaAbTyAb4L0QygGUAzgGYAzYA/Y4yc3RbxAuY7JA5K+arUAAAAAElFTkSuQmCC': 'Checkers',
          'https://b1157417.smushcdn.com/1157417/wp-content/uploads/2024/07/cow-close-up-of-dairy-cattle-825x550.jpg?lossy=1&strip=1&webp=0': 'Web (cow)'
        }
      },
      table: {
        type: {summary: 'string'}
      },
    },
    initials: {
      control: "text"
    },
    size: {
      options: [ undefined, AvatarSize.LG, AvatarSize.MD, AvatarSize.SM, AvatarSize.XS ],
      control: {
        type: 'select',
        labels: {
          undefined: 'Default',
        }
      }
    }
  }
};

export default meta;
type Story = StoryObj<AvatarComponent>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Avatar: Story = {};
