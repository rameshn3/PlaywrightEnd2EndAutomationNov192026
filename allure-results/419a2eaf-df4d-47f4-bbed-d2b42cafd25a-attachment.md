# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: orangehrm\pim-add-employee.spec.ts >> PIM employee records >> Add an employee with valid required details
- Location: tests\orangehrm\pim-add-employee.spec.ts:4:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'Personal Details' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('heading', { name: 'Personal Details' }) with timeout 5000ms
  - waiting for getByRole('heading', { name: 'Personal Details' })
    - waiting for "https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewPersonalDetails/empNumber/303" navigation to finish...
    - navigated to "https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewPersonalDetails/empNumber/303"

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
  - heading "PIM" [level=6]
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
      - listitem: Configuration 
      - listitem:
        - link "Employee List":
          - /url: "#"
      - listitem:
        - link "Add Employee":
          - /url: "#"
      - listitem:
        - link "Reports":
          - /url: "#"
      - button ""
- heading "Add Employee" [level=6]
- separator
- button "Choose File"
- img "profile picture"
- button ""
- paragraph: "Accepts jpg, .png, .gif up to 1MB. Recommended dimensions: 200px X 200px"
- text: Employee Full Name*
- textbox "First Name": Qa1798168563216
- textbox "Middle Name"
- textbox "Last Name": PimEmployee
- text: Employee Id
- textbox: "0503"
- separator
- paragraph: Create Login Details
- checkbox
- separator
- paragraph: "* Required"
- button "Cancel"
- button "Save"
- paragraph: OrangeHRM OS 5.9.1
- paragraph:
  - text: © 2005 - 2026
  - link "OrangeHRM, Inc":
    - /url: http://www.orangehrm.com
  - text: . All rights reserved.
- text: 
- paragraph: Success
- paragraph: Successfully Saved
- button "×"
```

# Test source

```ts
  1  | import { test, expect } from '../../fixtures/orangeHrmFixtures';
  2  | 
  3  | test.describe('PIM employee records', () => {
  4  |   test('Add an employee with valid required details', async ({
  5  |     authenticatedOrangeHrmPimPage,
  6  |   }) => {
  7  |     const pimPage = authenticatedOrangeHrmPimPage;
  8  |     const firstName = `Qa${Date.now()}`;
  9  |     const lastName = 'PimEmployee';
  10 |     let employeeId = '';
  11 | 
  12 |     try {
  13 |       await pimPage.openAddEmployee();
  14 |       await expect(pimPage.firstNameInput).toBeVisible();
  15 |       await expect(pimPage.lastNameInput).toBeVisible();
  16 |       await expect(pimPage.employeeIdInput).toBeVisible();
  17 | 
  18 |       await pimPage.firstNameInput.fill(firstName);
  19 |       await pimPage.lastNameInput.fill(lastName);
  20 |       employeeId = (await pimPage.employeeIdInput.inputValue()).trim();
  21 |       expect(employeeId).not.toBe('');
  22 | 
  23 |       await pimPage.saveButton.click();
> 24 |       await expect(pimPage.getHeading('Personal Details')).toBeVisible();
     |                                                            ^ Error: expect(locator).toBeVisible() failed
  25 | 
  26 |       await expect(pimPage.firstNameInput).toHaveValue(firstName);
  27 |       await expect(pimPage.lastNameInput).toHaveValue(lastName);
  28 |       await expect(pimPage.employeeIdInput).toHaveValue(employeeId);
  29 |     } finally {
  30 |       if (employeeId) {
  31 |         await pimPage.deleteEmployeeById(employeeId);
  32 |       }
  33 |     }
  34 |   });
  35 | });
  36 | 
```