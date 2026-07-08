import { expect, test } from '@playwright/test';
import { createTestUser } from '../../support/factories/testDataFactory';

test.describe('mutation candidates @mutation-candidate', () => {
  test('factory creates valid and unique user data', () => {
    const a = createTestUser({ username: `mutationa${Date.now()}` });
    const b = createTestUser({ username: `mutationb${Date.now()}` });

    expect(a.email).toContain('@example.com');
    expect(a.password.length).toBeGreaterThanOrEqual(8);
    expect(a.email).not.toEqual(b.email);
  });
});
