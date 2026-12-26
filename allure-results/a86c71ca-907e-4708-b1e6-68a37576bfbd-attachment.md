# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: orangehrm\auth-valid-login.spec.ts >> Authentication and password recovery >> Log in with the supplied valid demo credentials
- Location: tests\orangehrm\auth-valid-login.spec.ts:6:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Marlen Frami')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('Marlen Frami') with timeout 5000ms
  - waiting for getByText('Marlen Frami')

```

```yaml
- complementary:
  - navigation "Sidepanel":
    - link "client brand banner":
      - /url: https://www.orangehrm.com/
      - img "client brand banner"
    - textbox "Search"
    - button ""
    - separator
    - list:
      - listitem:
        - link "Admin":
          - /url: /web/index.php/admin/viewAdminModule
      - listitem:
        - link "PIM":
          - /url: /web/index.php/pim/viewPimModule
      - listitem:
        - link "Leave":
          - /url: /web/index.php/leave/viewLeaveModule
      - listitem:
        - link "Time":
          - /url: /web/index.php/time/viewTimeModule
      - listitem:
        - link "Recruitment":
          - /url: /web/index.php/recruitment/viewRecruitmentModule
      - listitem:
        - link "My Info":
          - /url: /web/index.php/pim/viewMyDetails
      - listitem:
        - link "Performance":
          - /url: /web/index.php/performance/viewPerformanceModule
      - listitem:
        - link "Dashboard":
          - /url: /web/index.php/dashboard/index
      - listitem:
        - link "Directory":
          - /url: /web/index.php/directory/viewDirectory
      - listitem:
        - link "Maintenance":
          - /url: /web/index.php/maintenance/viewMaintenanceModule
      - listitem:
        - link "Claim":
          - /url: /web/index.php/claim/viewClaimModule
          - img
          - text: Claim
      - listitem:
        - link "Buzz":
          - /url: /web/index.php/buzz/viewBuzz
- banner:
  - heading "Dashboard" [level=6]
  - link "Upgrade":
    - /url: https://orangehrm.com/open-source/upgrade-to-advanced
    - button "Upgrade"
  - list:
    - listitem:
      - img "profile picture"
      - paragraph: John Doe
      - text: 
  - navigation "Topbar Menu":
    - list:
      - button ""
- text: 
- paragraph: Time at Work
- separator
- img "profile picture"
- paragraph: Punched Out
- paragraph: "Punched Out: Dec 24th at 06:58 PM (GMT -8)"
- text: 0h 1m Today
- button ""
- separator
- paragraph: This Week
- paragraph: Dec 21 - Dec 27
- text: 
- paragraph: 0h 1m
- text: 
- paragraph: My Actions
- separator
- button
- paragraph: (1) Pending Self Review
- text: 
- paragraph: Quick Launch
- separator
- button "Assign Leave"
- paragraph: Assign Leave
- button "Leave List"
- paragraph: Leave List
- button "Timesheets"
- paragraph: Timesheets
- button "Apply Leave"
- paragraph: Apply Leave
- button "My Leave"
- paragraph: My Leave
- button "My Timesheet"
- paragraph: My Timesheet
- text: 
- paragraph: Buzz Latest Posts
- separator
- img "profile picture"
- paragraph: John Mike Doe
- paragraph: 2026-25-12 08:03 AM
- separator
- paragraph: "QA edit test pFhomVCx: Stultus aut advenio tumultus verbum. [Edited: victoria conatus quia ak7eqtLc]"
- paragraph: Employees on Leave Today
- text: 
- separator
- img "No Content"
- paragraph: No Employees are on Leave Today
- text: 
- paragraph: Employee Distribution by Sub Unit
- separator
- list:
  - listitem: Engineering
  - listitem: Human Resources
  - listitem: Administration
  - listitem: Client Services
  - listitem: Unassigned
- text: 
- paragraph: Employee Distribution by Location
- separator
- list:
  - listitem: Texas R&D
  - listitem: New York Sales Office
  - listitem: Unassigned
- paragraph: OrangeHRM OS 5.9.1
- paragraph:
  - text: © 2005 - 2026
  - link "OrangeHRM, Inc":
    - /url: http://www.orangehrm.com
  - text: . All rights reserved.
```

# Test source

```ts
  1  | // spec: test-plans/orangehrm-comprehensive-test-plan.md
  2  | // seed: tests/seed.spec.ts
  3  | 
  4  | import { test, expect } from '../../fixtures/orangeHrmFixtures';
  5  | test.describe('Authentication and password recovery', () => {
  6  |   test('Log in with the supplied valid demo credentials', async ({
  7  |     orangeHrmLoginPage,
  8  |     orangeHrmDashboardPage,
  9  |   }) => {
  10 |     await orangeHrmLoginPage.goto();
  11 | 
  12 |     await expect(orangeHrmLoginPage.getHeading('Login')).toBeVisible();
  13 |     await expect(orangeHrmLoginPage.usernameInput).toBeVisible();
  14 |     await expect(orangeHrmLoginPage.passwordInput).toBeVisible();
  15 |     await expect(orangeHrmLoginPage.loginButton).toBeVisible();
  16 | 
  17 |     await orangeHrmLoginPage.submitCredentials();
  18 | 
  19 |     await expect(orangeHrmDashboardPage.dashboardLink).toBeVisible();
> 20 |     await expect(orangeHrmDashboardPage.currentUserProfile).toBeVisible();
     |                                                             ^ Error: expect(locator).toBeVisible() failed
  21 |   });
  22 | });
  23 | 
```