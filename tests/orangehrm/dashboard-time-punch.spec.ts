// spec: test-plans/orangehrm-comprehensive-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../../fixtures/orangeHrmFixtures';
test.describe('Dashboard and navigation', () => {
  test('Punch in and out from the dashboard time widget', async ({
    authenticatedOrangeHrmDashboard,
  }) => {
    test.setTimeout(60_000);
    const dashboard = authenticatedOrangeHrmDashboard;

    const punchedIn = dashboard.punchedIn;
    const punchedOut = dashboard.punchedOut;

    await expect(punchedIn.or(punchedOut)).toBeVisible({ timeout: 15_000 });

    // Normalize an active punch left by an interrupted run against the shared demo account.
    if (await punchedIn.isVisible()) {
      await dashboard.clickTimeWidgetPunchButton();
      await expect(dashboard.getHeading('Punch Out')).toBeVisible({
        timeout: 15_000,
      });
      await dashboard.confirmPunch('Out');
      await expect(dashboard.getHeading('Punch In')).toBeVisible({
        timeout: 15_000,
      });
      await dashboard.goToDashboard();
    }

    // 2. Verify the account is Punched Out, then use the Time at Work widget to punch in.
    await expect(punchedOut).toBeVisible({ timeout: 15_000 });
    await expect(dashboard.timeWidgetPunchButton).toBeVisible();
    await dashboard.clickTimeWidgetPunchButton();
    await expect(dashboard.getHeading('Punch In')).toBeVisible({
      timeout: 15_000,
    });
    await dashboard.confirmPunch('In');

    // 3. Verify the account is Punched In, then punch out and verify it returns to Punched Out.
    await expect(dashboard.getHeading('Punch Out')).toBeVisible({
      timeout: 15_000,
    });
    await expect(dashboard.getText('Punched in time')).toBeVisible({ timeout: 15_000 });
    await dashboard.goToDashboard();
    await expect(punchedIn).toBeVisible({ timeout: 15_000 });
    await dashboard.clickTimeWidgetPunchButton();
    await expect(dashboard.getHeading('Punch Out')).toBeVisible({
      timeout: 15_000,
    });
    await dashboard.confirmPunch('Out');
    await expect(dashboard.getHeading('Punch In')).toBeVisible({
      timeout: 15_000,
    });
    await dashboard.goToDashboard();
    await expect(punchedOut).toBeVisible({ timeout: 15_000 });
  });
});
