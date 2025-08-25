import {test, expect} from '@playwright/test';
import {StoryPO} from '../../../../.storybook/playwright/story.po';
import {AvatarComponentPo} from './avatar.component.po';
import {Icon} from '../../../models/icons.enum';

const storyBookCategory ='Components/Avatar';
const storyBookStory ='Avatar';

test.describe('Avatar component', async () => {
  test('Shows nothing by default', async ({page}) => {
    await StoryPO.goto(page,storyBookCategory, storyBookStory, {});
    const po = await StoryPO.getComponentPO(page, AvatarComponentPo);
    await expect(po.initials).not.toBeVisible();
    await expect(po.icon).not.toBeVisible();
    await expect(po.image).not.toBeVisible();
  });

  test('Shows initials when set by default', async ({page}) => {
    await StoryPO.goto(page,storyBookCategory, storyBookStory, {
      initials: 'SB'
    });
    const po = await StoryPO.getComponentPO(page, AvatarComponentPo);
    await expect(po.initials).toBeVisible();
    await expect(po.icon).not.toBeVisible();
    await expect(po.image).not.toBeVisible();
  });

  test('Overrides initials with icon when set.', async ({page}) => {
    await StoryPO.goto(page,storyBookCategory, storyBookStory, {
      initials: 'SB',
      icon: Icon.Home
    });
    const po = await StoryPO.getComponentPO(page, AvatarComponentPo);
    await expect(po.initials).not.toBeVisible();
    await expect(po.icon).toBeVisible();
    await expect(po.image).not.toBeVisible();
  });
});
