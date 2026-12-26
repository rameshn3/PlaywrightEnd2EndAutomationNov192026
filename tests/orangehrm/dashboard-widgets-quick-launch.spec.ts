// spec: test-plans/orangehrm-comprehensive-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../../fixtures/orangeHrmFixtures';
test.describe('Dashboard and navigation', () => {
  test('Load dashboard widgets and quick-launch actions', async ({
    authenticatedOrangeHrmDashboard,
  }) => {
    test.setTimeout(90_000);
    const dashboard = authenticatedOrangeHrmDashboard;

    // 2. Verify the dashboard widgets and quick-launch controls are visible.
    await expect(dashboard.getText('Time at Work')).toBeVisible({ timeout: 15_000 });
    await expect(dashboard.getText('My Actions')).toBeVisible({ timeout: 15_000 });
    await expect(dashboard.getText('Quick Launch')).toBeVisible({ timeout: 15_000 });
    await expect(dashboard.getText('Buzz Latest Posts')).toBeVisible({ timeout: 15_000 });
    await expect(dashboard.getText('Employee Distribution by Sub Unit')).toBeVisible({
      timeout: 15_000,
    });
    await expect(dashboard.getText('Employee Distribution by Location')).toBeVisible({
      timeout: 15_000,
    });

    // 3. Activate each quick-launch control and verify it opens the corresponding workflow, returning to Dashboard before checking the next control.
    const assignLeave = dashboard.getQuickLaunchButton('Assign Leave');
    await expect(assignLeave).toBeVisible({ timeout: 15_000 });
    await dashboard.openQuickLaunchAction('Assign Leave');
    await expect(dashboard.getHeading('Assign Leave')).toBeVisible();
    await dashboard.goToDashboard();

    const leaveList = dashboard.getQuickLaunchButton('Leave List');
    await expect(leaveList).toBeVisible({ timeout: 15_000 });
    await dashboard.openQuickLaunchAction('Leave List');
    await expect(dashboard.getHeading('Leave List')).toBeVisible();
    await dashboard.goToDashboard();

    const timesheets = dashboard.getQuickLaunchButton('Timesheets');
    await expect(timesheets).toBeVisible({ timeout: 15_000 });
    await dashboard.openQuickLaunchAction('Timesheets');
    await expect(dashboard.getHeading('Timesheets Pending Action')).toBeVisible();
    await dashboard.goToDashboard();

    const applyLeave = dashboard.getQuickLaunchButton('Apply Leave');
    await expect(applyLeave).toBeVisible({ timeout: 15_000 });
    await dashboard.openQuickLaunchAction('Apply Leave');
    await expect(dashboard.getHeading('Apply Leave')).toBeVisible();
    await dashboard.goToDashboard();

    const myLeave = dashboard.getQuickLaunchButton('My Leave');
    await expect(myLeave).toBeVisible({ timeout: 15_000 });
    await dashboard.openQuickLaunchAction('My Leave');
    await expect(dashboard.getHeading('My Leave List')).toBeVisible();
    await dashboard.goToDashboard();

    const myTimesheet = dashboard.getQuickLaunchButton('My Timesheet');
    await expect(myTimesheet).toBeVisible({ timeout: 15_000 });
    await dashboard.openQuickLaunchAction('My Timesheet');
    await expect(dashboard.getHeading('My Timesheet')).toBeVisible();
  });
});
