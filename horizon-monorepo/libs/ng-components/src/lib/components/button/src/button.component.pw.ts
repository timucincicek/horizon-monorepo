import {test, expect} from '@playwright/test';
import {StoryPO} from '../../../../.storybook/playwright/story.po';
import { Icon } from '../../../models/icons.enum'
import {ButtonComponentPO} from './button.component.po';
const storyBookCategory ='Components/Button';
const storyBookStory ='Primary';

test.beforeEach(StoryPO.open(storyBookCategory, storyBookStory));

test.describe('Button component', async () => {
  test('has the provided label', async ({page}) => {
    const po = await StoryPO.getComponentPO(page, ButtonComponentPO);
    await expect(po.label).toBeVisible();
    await expect(po.label).toHaveText('Button');
  });

  test('does not show the label or trailing icon when set to icon only.', async ({page}) => {
    await StoryPO.goto(page,storyBookCategory, storyBookStory, {
      iconOnly: 'true',
      leadingIcon: Icon.Question_mark,
      trailingIcon: Icon.Question_mark
    });
    const po = await StoryPO.getComponentPO(page, ButtonComponentPO);
    await expect(po.label).not.toBeVisible();
    await expect(po.leadingIcon).toBeVisible();
    await expect(po.trailingIcon).not.toBeVisible();
  });

  test('emits event when clicked', async ({ page }) => {
    const po: ButtonComponentPO = await StoryPO.getComponentPO(page, ButtonComponentPO);
    await po.click()
    expect((await StoryPO.getActions(page)).length).toEqual(1);
  });
});
