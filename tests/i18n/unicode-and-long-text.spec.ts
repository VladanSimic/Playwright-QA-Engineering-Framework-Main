import { expect, test } from '../../fixtures/base';

test.describe('i18n and unicode input @i18n', () => {
  test('article editor accepts unicode, Serbian Latin/Cyrillic and emoji safely', async ({ page, apiClient }) => {
    const user = { username: `i18n${Date.now()}`, email: `i18n-${Date.now()}@example.com`, password: 'Password123!' };
    await apiClient.registerUser(user);
    const login = await apiClient.login(user.email, user.password);
    await page.addInitScript((session) => {
      localStorage.setItem('conduitToken', session.token);
      localStorage.setItem('conduitUsername', session.username);
    }, login);

    await page.goto('/editor');
    await page.getByPlaceholder('Article Title').fill('Ćirilica и latinica QA ✅');
    await page.getByPlaceholder("What's this article about?").fill('Unicode smoke test');
    await page.getByPlaceholder('Write your article (in markdown)').fill('Ovo je tekst sa č, ć, ž, š, đ, emoji 🚀 i RTL مثال.');
    await page.getByRole('button', { name: 'Publish Article' }).click();

    await expect(page.getByRole('heading', { name: 'Ćirilica и latinica QA ✅' })).toBeVisible();
  });
});
