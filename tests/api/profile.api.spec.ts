import { test, expect } from '../../fixtures/base';

test.describe('@api User profile API', () => {
  test('updates current user bio', async ({ apiClient, userFactory }) => {
    const user = userFactory();
    await apiClient.registerUser(user);

    const newBio = `QA automation profile updated at ${new Date().toISOString()}`;
    const updatedUser = await apiClient.updateCurrentUser({ bio: newBio });

    expect(updatedUser.bio).toBe(newBio);
  });

  test('returns public tag list @smoke', async ({ apiClient }) => {
    const tags = await apiClient.getTags();

    expect(Array.isArray(tags)).toBe(true);
  });
});
