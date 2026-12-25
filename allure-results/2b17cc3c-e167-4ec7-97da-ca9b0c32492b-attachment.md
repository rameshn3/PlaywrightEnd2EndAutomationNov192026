# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: orangehrm\pim-employee-search.spec.ts >> PIM employee records >> Search employees by ID, show no match, and reset the filters
- Location: tests\orangehrm\pim-employee-search.spec.ts:4:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('No Records Found', { exact: true })
Expected: visible
Error: strict mode violation: getByText('No Records Found', { exact: true }) resolved to 2 elements:
    1) <span data-v-7b563373="" data-v-5a621acd="" class="oxd-text oxd-text--span">No Records Found</span> aka locator('span').filter({ hasText: 'No Records Found' })
    2) <p data-v-7b563373="" data-v-35c8fe09="" class="oxd-text oxd-text--p oxd-text--toast-message oxd-toast-content-text">No Records Found</p> aka locator('#oxd-toaster_1').getByText('No Records Found')

Call log:
  - Expect "toBeVisible" getByText('No Records Found', { exact: true }) with timeout 5000ms
  - waiting for getByText('No Records Found', { exact: true })

```

# Page snapshot

```yaml
- generic [ref=f3e2]:
  - generic [ref=f3e3]:
    - generic:
      - complementary [ref=f3e4]:
        - navigation "Sidepanel" [ref=f3e5]:
          - generic [ref=f3e6]:
            - link [ref=f3e7] [cursor=pointer]:
              - /url: https://www.orangehrm.com/
              - img "client brand banner" [ref=f3e9]
            - text: 
          - generic [ref=f3e10]:
            - generic [ref=f3e11]:
              - generic [ref=f3e12]:
                - textbox "Search" [ref=f3e15]
                - button "" [ref=f3e16] [cursor=pointer]
              - separator [ref=f3e18]
            - list [ref=f3e19]:
              - listitem [ref=f3e20]:
                - link "Admin" [ref=f3e21] [cursor=pointer]:
                  - /url: /web/index.php/admin/viewAdminModule
              - listitem [ref=f3e25]:
                - link "PIM" [ref=f3e26] [cursor=pointer]:
                  - /url: /web/index.php/pim/viewPimModule
              - listitem [ref=f3e41]:
                - link "Leave" [ref=f3e42] [cursor=pointer]:
                  - /url: /web/index.php/leave/viewLeaveModule
              - listitem [ref=f3e46]:
                - link "Time" [ref=f3e47] [cursor=pointer]:
                  - /url: /web/index.php/time/viewTimeModule
              - listitem [ref=f3e54]:
                - link "Recruitment" [ref=f3e55] [cursor=pointer]:
                  - /url: /web/index.php/recruitment/viewRecruitmentModule
              - listitem [ref=f3e62]:
                - link "My Info" [ref=f3e63] [cursor=pointer]:
                  - /url: /web/index.php/pim/viewMyDetails
              - listitem [ref=f3e70]:
                - link "Performance" [ref=f3e71] [cursor=pointer]:
                  - /url: /web/index.php/performance/viewPerformanceModule
              - listitem [ref=f3e80]:
                - link "Dashboard" [ref=f3e81] [cursor=pointer]:
                  - /url: /web/index.php/dashboard/index
              - listitem [ref=f3e85]:
                - link "Directory" [ref=f3e86] [cursor=pointer]:
                  - /url: /web/index.php/directory/viewDirectory
              - listitem [ref=f3e90]:
                - link "Maintenance" [ref=f3e91] [cursor=pointer]:
                  - /url: /web/index.php/maintenance/viewMaintenanceModule
              - listitem [ref=f3e96]:
                - link "Claim" [ref=f3e97] [cursor=pointer]:
                  - /url: /web/index.php/claim/viewClaimModule
              - listitem [ref=f3e105]:
                - link "Buzz" [ref=f3e106] [cursor=pointer]:
                  - /url: /web/index.php/buzz/viewBuzz
      - banner [ref=f3e110]:
        - generic [ref=f3e111]:
          - generic [ref=f3e112]:
            - text: 
            - heading "PIM" [level=6] [ref=f3e114]
          - link [ref=f3e116]:
            - /url: https://orangehrm.com/open-source/upgrade-to-advanced
            - button "Upgrade" [ref=f3e117] [cursor=pointer]
          - list [ref=f3e123]:
            - listitem [ref=f3e124]:
              - generic [ref=f3e125] [cursor=pointer]:
                - img "profile picture" [ref=f3e126]
                - paragraph [ref=f3e127]: John Doe
                - generic [ref=f3e128]: 
        - navigation "Topbar Menu" [ref=f3e130]:
          - list [ref=f3e131]:
            - listitem [ref=f3e132] [cursor=pointer]:
              - generic [ref=f3e133]:
                - text: Configuration
                - generic [ref=f3e134]: 
            - listitem [ref=f3e135] [cursor=pointer]:
              - link "Employee List" [ref=f3e136]:
                - /url: "#"
            - listitem [ref=f3e137] [cursor=pointer]:
              - link "Add Employee" [ref=f3e138]:
                - /url: "#"
            - listitem [ref=f3e139] [cursor=pointer]:
              - link "Reports" [ref=f3e140]:
                - /url: "#"
            - button "" [ref=f3e142] [cursor=pointer]
    - generic [ref=f3e144]:
      - generic [ref=f3e146]:
        - generic [ref=f3e147]:
          - generic [ref=f3e148]:
            - heading "Employee Information" [level=5] [ref=f3e150]
            - button "" [ref=f3e153] [cursor=pointer]
          - separator [ref=f3e155]
          - generic [ref=f3e157]:
            - generic [ref=f3e159]:
              - generic [ref=f3e161]:
                - generic [ref=f3e162]: Employee Name
                - textbox "Type for hints..." [ref=f3e167]
              - generic [ref=f3e169]:
                - generic [ref=f3e170]: Employee Id
                - textbox [ref=f3e173]: "9999999999"
              - generic [ref=f3e175]:
                - generic [ref=f3e176]: Employment Status
                - generic [ref=f3e180] [cursor=pointer]:
                  - generic [ref=f3e181]: "-- Select --"
                  - generic [ref=f3e182]: 
              - generic [ref=f3e185]:
                - generic [ref=f3e186]: Include
                - generic [ref=f3e190] [cursor=pointer]:
                  - generic [ref=f3e191]: Current Employees Only
                  - generic [ref=f3e192]: 
              - generic [ref=f3e195]:
                - generic [ref=f3e196]: Supervisor Name
                - textbox "Type for hints..." [ref=f3e201]
              - generic [ref=f3e203]:
                - generic [ref=f3e204]: Job Title
                - generic [ref=f3e208] [cursor=pointer]:
                  - generic [ref=f3e209]: "-- Select --"
                  - generic [ref=f3e210]: 
              - generic [ref=f3e213]:
                - generic [ref=f3e214]: Sub Unit
                - generic [ref=f3e218] [cursor=pointer]:
                  - generic [ref=f3e219]: "-- Select --"
                  - generic [ref=f3e220]: 
            - separator [ref=f3e222]
            - generic [ref=f3e223]:
              - button "Reset" [ref=f3e224] [cursor=pointer]
              - button "Search" [active] [ref=f3e225] [cursor=pointer]
        - generic [ref=f3e226]:
          - button " Add" [ref=f3e228] [cursor=pointer]:
            - generic [ref=f3e229]: 
            - text: Add
          - generic [ref=f3e230]:
            - separator [ref=f3e231]
            - generic [ref=f3e232]: No Records Found
          - table [ref=f3e235]:
            - rowgroup [ref=f3e236]:
              - row [ref=f3e237]:
                - columnheader "" [ref=f3e238]:
                  - generic [ref=f3e240] [cursor=pointer]:
                    - checkbox "" [ref=f3e241]
                    - generic [ref=f3e242]: 
                - columnheader "Id " [ref=f3e244]:
                  - text: Id
                  - generic [ref=f3e245]:
                    - generic [ref=f3e246] [cursor=pointer]: 
                    - text:  
                - columnheader "First (& Middle) Name " [ref=f3e247]:
                  - text: First (& Middle) Name
                  - generic [ref=f3e248]:
                    - generic [ref=f3e249] [cursor=pointer]: 
                    - text:  
                - columnheader "Last Name " [ref=f3e250]:
                  - text: Last Name
                  - generic [ref=f3e251]:
                    - generic [ref=f3e252] [cursor=pointer]: 
                    - text:  
                - columnheader "Job Title " [ref=f3e253]:
                  - text: Job Title
                  - generic [ref=f3e254]:
                    - generic [ref=f3e255] [cursor=pointer]: 
                    - text:  
                - columnheader "Employment Status " [ref=f3e256]:
                  - text: Employment Status
                  - generic [ref=f3e257]:
                    - generic [ref=f3e258] [cursor=pointer]: 
                    - text:  
                - columnheader "Sub Unit " [ref=f3e259]:
                  - text: Sub Unit
                  - generic [ref=f3e260]:
                    - generic [ref=f3e261] [cursor=pointer]: 
                    - text:  
                - columnheader "Supervisor " [ref=f3e262]:
                  - text: Supervisor
                  - generic [ref=f3e263]:
                    - generic [ref=f3e264] [cursor=pointer]: 
                    - text:  
                - columnheader "Actions" [ref=f3e265]
            - rowgroup
      - generic [ref=f3e267]:
        - paragraph [ref=f3e268]: OrangeHRM OS 5.9.1
        - paragraph [ref=f3e269]:
          - text: © 2005 - 2026
          - link "OrangeHRM, Inc" [ref=f3e270] [cursor=pointer]:
            - /url: http://www.orangehrm.com
          - text: . All rights reserved.
  - generic [ref=f3e272] [cursor=pointer]:
    - generic [ref=f3e273]:
      - generic [ref=f3e274]: 
      - generic [ref=f3e277]:
        - paragraph [ref=f3e278]: Info
        - paragraph [ref=f3e279]: No Records Found
    - button "×" [ref=f3e281]
```

# Test source

```ts
  1  | import { test, expect } from '../../fixtures/orangeHrmFixtures';
  2  | 
  3  | test.describe('PIM employee records', () => {
  4  |   test('Search employees by ID, show no match, and reset the filters', async ({
  5  |     authenticatedOrangeHrmPimPage,
  6  |   }) => {
  7  |     const pimPage = authenticatedOrangeHrmPimPage;
  8  |     await pimPage.openEmployeeList();
  9  | 
  10 |     const firstEmployeeRow = pimPage.employeeRows.first();
  11 |     await expect(firstEmployeeRow).toBeVisible();
  12 |     const employeeId = (
  13 |       await firstEmployeeRow.getByRole('cell').nth(1).innerText()
  14 |     ).trim();
  15 |     expect(employeeId).not.toBe('');
  16 | 
  17 |     await pimPage.searchByEmployeeId(employeeId);
  18 |     await expect(pimPage.employeeRow(employeeId)).toHaveCount(1);
  19 | 
  20 |     await pimPage.searchByEmployeeId('9999999999');
> 21 |     await expect(pimPage.getText('No Records Found')).toBeVisible();
     |                                                       ^ Error: expect(locator).toBeVisible() failed
  22 | 
  23 |     await pimPage.resetButton.click();
  24 |     await expect(pimPage.employeeRow(employeeId)).toBeVisible();
  25 |   });
  26 | });
  27 | 
```