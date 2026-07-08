import { expect, test } from '../../fixtures/base';

test.describe('component-style: editor form @component', () => {
  test('supports long but valid article input without layout breakage', async ({ page }) => {
    await page.setContent(`
      <form id="editor" style="max-width: 760px">
        <input placeholder="Article Title" />
        <input placeholder="What's this article about?" />
        <textarea placeholder="Write your article (in markdown)"></textarea>
        <input placeholder="Enter tags" />
        <button>Publish Article</button>
      </form>
    `);

    await page.getByPlaceholder('Article Title').fill('A practical QA strategy for full-stack apps');
    await page.getByPlaceholder("What's this article about?").fill('Risk-based testing and automation layers');
    await page.getByPlaceholder('Write your article (in markdown)').fill('A'.repeat(2000));
    await expect(page.locator('body')).not.toHaveCSS('overflow-x', 'scroll');
    await expect(page.getByRole('button', { name: 'Publish Article' })).toBeVisible();
  });
});
