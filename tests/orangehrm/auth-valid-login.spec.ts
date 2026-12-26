// spec: test-plans/orangehrm-comprehensive-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../../fixtures/orangeHrmFixtures';
test.describe('Authentication and password recovery', () => {
  test('Log in with the supplied valid demo credentials', async ({
    orangeHrmLoginPage,
    orangeHrmDashboardPage,
  }) => {
    await orangeHrmLoginPage.goto();

    await expect(orangeHrmLoginPage.getHeading('Login')).toBeVisible();
    await expect(orangeHrmLoginPage.usernameInput).toBeVisible();
    await expect(orangeHrmLoginPage.passwordInput).toBeVisible();
    await expect(orangeHrmLoginPage.loginButton).toBeVisible();

    await orangeHrmLoginPage.submitCredentials();

    await expect(orangeHrmDashboardPage.dashboardLink).toBeVisible();
    await expect(orangeHrmDashboardPage.currentUserProfile).toBeVisible();
  });
});
