// spec: test-plans/orangehrm-comprehensive-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../../fixtures/orangeHrmFixtures';
test.describe('Dashboard and navigation', () => {
  test('Search and clear the side navigation', async ({ authenticatedOrangeHrmDashboard }) => {
    const dashboard = authenticatedOrangeHrmDashboard;

    await dashboard.searchInput.fill('Time');
    await expect(dashboard.sidePanel.getByRole('link', { name: 'Time' })).toBeVisible();

    await dashboard.searchInput.fill('no-such-orangehrm-module');
    await expect(dashboard.navigationLinks).toHaveCount(0);

    await dashboard.searchInput.fill('');
    await expect(dashboard.navigationLinks).toHaveText([
      'Admin',
      'PIM',
      'Leave',
      'Time',
      'Recruitment',
      'My Info',
      'Performance',
      'Dashboard',
      'Directory',
      'Maintenance',
      'Claim',
      'Buzz',
    ]);
  });
});
