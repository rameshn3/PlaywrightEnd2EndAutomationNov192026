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

Locator: getByText('Qa1798168508844 PimEmployee', { exact: true })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('Qa1798168508844 PimEmployee', { exact: true }) with timeout 5000ms
  - waiting for getByText('Qa1798168508844 PimEmployee', { exact: true })
    - waiting for "https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewPersonalDetails/empNumber/301" navigation to finish...
    - navigated to "https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewPersonalDetails/empNumber/301"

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
- heading [level=6]
- img "profile picture"
- tablist:
  - tab "Personal Details":
    - link "Personal Details":
      - /url: /web/index.php/pim/viewPersonalDetails/empNumber/301
  - tab "Contact Details":
    - link "Contact Details":
      - /url: /web/index.php/pim/contactDetails/empNumber/301
  - tab "Emergency Contacts":
    - link "Emergency Contacts":
      - /url: /web/index.php/pim/viewEmergencyContacts/empNumber/301
  - tab "Dependents":
    - link "Dependents":
      - /url: /web/index.php/pim/viewDependents/empNumber/301
  - tab "Immigration":
    - link "Immigration":
      - /url: /web/index.php/pim/viewImmigration/empNumber/301
  - tab "Job":
    - link "Job":
      - /url: /web/index.php/pim/viewJobDetails/empNumber/301
  - tab "Salary":
    - link "Salary":
      - /url: /web/index.php/pim/viewSalaryList/empNumber/301
  - tab "Report-to":
    - link "Report-to":
      - /url: /web/index.php/pim/viewReportToDetails/empNumber/301
  - tab "Qualifications":
    - link "Qualifications":
      - /url: /web/index.php/pim/viewQualifications/empNumber/301
  - tab "Memberships":
    - link "Memberships":
      - /url: /web/index.php/pim/viewMemberships/empNumber/301
- heading "Personal Details" [level=6]
- separator
- text: Employee Full Name*
- textbox "First Name"
- textbox "Middle Name"
- textbox "Last Name"
- separator
- text: Employee Id
- textbox
- text: Other Id
- textbox
- text: Driver's License Number
- textbox
- text: License Expiry Date
- textbox "yyyy-dd-mm"
- text: 
- separator
- text: Nationality -- Select --  Marital Status -- Select --  Date of Birth
- textbox "yyyy-dd-mm"
- text:  Gender
- radio "Male"
- text: Male
- radio "Female"
- text: Female
- separator
- paragraph: "* Required"
- button "Save"
- separator
- heading "Attachments" [level=6]
- button " Add"
- table
- paragraph: OrangeHRM OS 5.9.1
- paragraph:
  - text: © 2005 - 2026
  - link "OrangeHRM, Inc":
    - /url: http://www.orangehrm.com
  - text: . All rights reserved.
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
> 24 |       await expect(pimPage.getText(`${firstName} ${lastName}`)).toBeVisible();
     |                                                                 ^ Error: expect(locator).toBeVisible() failed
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