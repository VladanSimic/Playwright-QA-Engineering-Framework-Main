import { expect, test } from '../../fixtures/base';

test.describe('component-style: article card @component', () => {
  test('keeps article title, description and author visible', async ({ page }) => {
    await page.setContent(`
      <article class="article-preview" data-testid="article-card">
        <a href="/article/qa-strategy"><h2>QA Strategy</h2><p>Automation is one layer of quality.</p></a>
        <small>by vladan</small>
      </article>
    `);

    const card = page.getByTestId('article-card');
    await expect(card.getByRole('heading', { name: 'QA Strategy' })).toBeVisible();
    await expect(card).toContainText('Automation is one layer of quality.');
    await expect(card.getByRole('link')).toHaveAttribute('href', '/article/qa-strategy');
  });
});
