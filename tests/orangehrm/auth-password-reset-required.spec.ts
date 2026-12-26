// spec: test-plans/orangehrm-comprehensive-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../../fixtures/orangeHrmFixtures';
test.describe('Authentication and password recovery', () => {
  test('Validate required username on password reset', async ({ orangeHrmLoginPage }) => {
    await orangeHrmLoginPage.openPasswordReset();
    await orangeHrmLoginPage.submitPasswordResetWithoutUsername();
    await expect(orangeHrmLoginPage.getText('Required')).toBeVisible();
    await expect(orangeHrmLoginPage.getHeading('Reset Password')).toBeVisible();
  });
});
