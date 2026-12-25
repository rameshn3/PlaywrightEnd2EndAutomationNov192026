# OrangeHRM Open-Source Demo — Comprehensive QA Scenarios

## Application Overview

End-to-end functional and negative-test plan for the OrangeHRM OS 5.9.1 demo at https://opensource-demo.orangehrmlive.com/web/index.php/auth/login. The public demo was explored with the supplied Admin account. Visible modules include Admin, PIM, Leave, Time, Recruitment, My Info, Performance, Dashboard, Directory, Maintenance, Claim, and Buzz. Scenarios cover authentication, navigation, employee and system administration, self-service, leave/time/recruitment/performance/claim/social workflows, filtering, validation, and authorization. The demo is shared and seeded rather than truly blank: start each scenario from its stated route with a resettable isolated test state, use unique test records, and clean up records created by the test. Do not run destructive purge/delete scenarios on shared demo data; destructive checks require an explicitly disposable isolated environment. Credentials are supplied by the user and should be stored in approved test configuration, not committed to source or printed in logs.

## Test Scenarios

### 1. Authentication and password recovery

**Seed:** `tests\seed.spec.ts`

#### 1.1. Log in with the supplied valid demo credentials

**File:** `test-plans\scenarios\auth-valid-login.spec.ts`

**Steps:**
  1. Start from a fresh browser context on the OrangeHRM login page.
    - expect: The Login form is displayed with Username, Password, and Login controls.
  2. Enter the supplied demo username and password, then select Login.
    - expect: Authentication succeeds and the Dashboard loads.
    - expect: The signed-in user menu is available.

#### 1.2. Reject a blank login submission

**File:** `test-plans\scenarios\auth-required-fields.spec.ts`

**Steps:**
  1. Start from the login page with both fields empty and select Login.
    - expect: Required-field validation is shown for missing credentials.
    - expect: The user remains on the login page.

#### 1.3. Reject an unknown username

**File:** `test-plans\scenarios\auth-invalid-username.spec.ts`

**Steps:**
  1. Enter a username not present in the test fixture and a non-empty password, then select Login.
    - expect: Authentication fails with a clear error.
    - expect: The Dashboard is not opened.

#### 1.4. Reject an incorrect password for a valid user

**File:** `test-plans\scenarios\auth-invalid-password.spec.ts`

**Steps:**
  1. Enter the valid demo username with an incorrect password and select Login.
    - expect: Authentication fails with a clear error.
    - expect: The user remains unauthenticated.

#### 1.5. Validate required username on password reset

**File:** `test-plans\scenarios\auth-password-reset-required.spec.ts`

**Steps:**
  1. From Login, open Forgot your password? and submit Reset Password without entering a username.
    - expect: The reset form identifies the missing username.
    - expect: No reset request is submitted.

#### 1.6. Submit password reset request for a known username

**File:** `test-plans\scenarios\auth-password-reset-valid.spec.ts`

**Steps:**
  1. Open the password reset form from Login, enter a known test username, and select Reset Password.
    - expect: A confirmation state is shown without exposing account secrets.
    - expect: The application handles the request consistently with its configured reset/email behavior.

#### 1.7. Cancel password reset and return to Login

**File:** `test-plans\scenarios\auth-password-reset-cancel.spec.ts`

**Steps:**
  1. Open the password reset form and select Cancel.
    - expect: The Login page is displayed.
    - expect: No reset request is generated.

#### 1.8. Log out and prevent access to protected pages

**File:** `test-plans\scenarios\auth-logout-protected-route.spec.ts`

**Steps:**
  1. Log in, open the signed-in user menu, and choose Logout.
    - expect: The Login page is displayed and the authenticated session ends.
  2. Navigate directly to a protected application URL in the same browser context.
    - expect: The application redirects to Login or otherwise denies access until authentication.

### 2. Dashboard and navigation

**Seed:** `tests\seed.spec.ts`

#### 2.1. Load dashboard widgets and quick-launch actions

**File:** `test-plans\scenarios\dashboard-widgets.spec.ts`

**Steps:**
  1. Log in and open Dashboard.
    - expect: Dashboard widgets render without a blocking error, including Time at Work, My Actions, Quick Launch, Buzz Latest Posts, and employee distribution widgets where data exists.
  2. Review the quick-launch controls without submitting changes.
    - expect: Assign Leave, Leave List, Timesheets, Apply Leave, My Leave, and My Timesheet controls are available and route to their corresponding workflows.

#### 2.2. Search and clear the side navigation

**File:** `test-plans\scenarios\dashboard-sidebar-search.spec.ts`

**Steps:**
  1. Enter a known module name in the sidebar Search field.
    - expect: Matching navigation options remain accessible.
  2. Replace the query with a value that matches no module, then clear the field.
    - expect: No unrelated result is selected for the unmatched query.
    - expect: Clearing restores the normal navigation list.

#### 2.3. Punch in and out from the dashboard time widget

**File:** `test-plans\scenarios\dashboard-time-punch.spec.ts`

**Steps:**
  1. In an isolated test account, open Dashboard and select the time punch action.
    - expect: The time-entry interaction is available and reflects the employee's current punched-in/out state.
  2. Complete the required punch action and verify the resulting dashboard state.
    - expect: The punch state and today's worked-time display update consistently.
    - expect: The test time record is cleaned up or the fixture is reset.

#### 2.4. Open account menu and verify account actions

**File:** `test-plans\scenarios\dashboard-user-menu.spec.ts`

**Steps:**
  1. Log in and open the signed-in user's profile menu.
    - expect: About, Support, Change Password, and Logout actions are displayed.
  2. Close the menu without selecting an action.
    - expect: The current page and authenticated session remain unchanged.

### 3. Admin system-user management

**Seed:** `tests\seed.spec.ts`

#### 3.1. Search users by username, role, employee, and status

**File:** `test-plans\scenarios\admin-user-search.spec.ts`

**Steps:**
  1. Open Admin and search using one known username.
    - expect: Only matching system-user records are returned.
  2. Repeat with role, employee-name suggestion, and status filters individually and in combination.
    - expect: Each filter narrows results correctly and combined filters use the expected AND behavior.

#### 3.2. Reset user filters and handle a no-match search

**File:** `test-plans\scenarios\admin-user-reset-no-results.spec.ts`

**Steps:**
  1. Enter a search term that cannot match any user and select Search.
    - expect: The results show an empty/no-records state without stale rows.
  2. Select Reset.
    - expect: Filter values clear and the default user list is restored.

#### 3.3. Create an enabled system user for a test employee

**File:** `test-plans\scenarios\admin-add-user-valid.spec.ts`

**Steps:**
  1. Open Admin > User Management and select Add.
    - expect: The Add User form displays required employee, username, role, status, and credential fields.
  2. Complete all required values with a unique test username and valid password confirmation, then save.
    - expect: The new user is saved and appears in the user list with the selected role and status.

#### 3.4. Validate missing, mismatched, and duplicate user credentials

**File:** `test-plans\scenarios\admin-add-user-validation.spec.ts`

**Steps:**
  1. Open Add User and try saving with required fields missing.
    - expect: Required-field validation is shown and no user is created.
  2. Enter mismatched password/confirmation values, then a username already in use, and attempt to save each case.
    - expect: The form reports the relevant validation and does not create duplicate or invalid accounts.

#### 3.5. Edit a test user's role or status

**File:** `test-plans\scenarios\admin-edit-user.spec.ts`

**Steps:**
  1. Locate a user created for this test and open its edit action.
    - expect: The edit form is populated with the selected user's current values.
  2. Change one permitted field, save, and search for the user again.
    - expect: The changed value persists for the correct user and unrelated records remain unchanged.

#### 3.6. Delete a disposable test user with confirmation

**File:** `test-plans\scenarios\admin-delete-user-isolated.spec.ts`

**Steps:**
  1. In an isolated environment, select only a disposable user created for this test and invoke Delete.
    - expect: A confirmation prompt identifies the pending action.
  2. Cancel once and verify the user remains; repeat and confirm deletion.
    - expect: Cancel preserves the record; confirmation removes only the selected disposable record.

### 4. PIM employee records

**Seed:** `tests\seed.spec.ts`

#### 4.1. Search employees with filters and no-match input

**File:** `test-plans\scenarios\pim-employee-search.spec.ts`

**Steps:**
  1. Open PIM > Employee List and search by a known employee name or ID.
    - expect: The matching employee appears with the expected identifying details.
  2. Search with an impossible value, then select Reset.
    - expect: The no-results state is displayed; Reset restores the default employee list.

#### 4.2. Add an employee with valid required details

**File:** `test-plans\scenarios\pim-add-employee-valid.spec.ts`

**Steps:**
  1. Open PIM > Add Employee and inspect required fields.
    - expect: The employee form exposes the required name fields and employee identifier behavior.
  2. Enter valid test employee details and save.
    - expect: The employee profile is created and its details page opens with the supplied values.

#### 4.3. Validate employee form required fields and duplicate identifier

**File:** `test-plans\scenarios\pim-add-employee-validation.spec.ts`

**Steps:**
  1. Attempt to save the Add Employee form with required values blank.
    - expect: Required-field errors appear and no employee is created.
  2. Enter a duplicate employee ID in the isolated fixture and submit.
    - expect: The duplicate identifier is rejected and existing employee records are unchanged.

#### 4.4. Edit employee information and verify persistence

**File:** `test-plans\scenarios\pim-edit-employee.spec.ts`

**Steps:**
  1. Open the test employee profile and update an allowed personal or job field.
    - expect: The form accepts valid values and saves successfully.
  2. Navigate away and return to the same profile.
    - expect: The updated value persists for the intended employee.

#### 4.5. Navigate employee profile sections

**File:** `test-plans\scenarios\pim-profile-tabs.spec.ts`

**Steps:**
  1. Open a test employee profile and visit Personal Details, Contact Details, Emergency Contacts, Dependents, Immigration, Job, Salary, Report-to, Qualifications, and Memberships tabs where available.
    - expect: Each tab loads the selected employee's section without navigating to a different employee or showing a blocking error.

#### 4.6. Upload and validate employee attachments

**File:** `test-plans\scenarios\pim-attachments-validation.spec.ts`

**Steps:**
  1. Open the employee profile Attachments section and add an allowed small test file.
    - expect: The attachment is listed with the expected name and can be retrieved if download is supported.
  2. Attempt an unsupported file type or a file exceeding the configured limit.
    - expect: The upload is rejected with a clear validation message and no invalid attachment is saved.

### 5. Leave management

**Seed:** `tests\seed.spec.ts`

#### 5.1. Apply for leave with a valid date range and leave type

**File:** `test-plans\scenarios\leave-apply-valid.spec.ts`

**Steps:**
  1. Open Leave > Apply or the Apply Leave quick launch and inspect available leave types and balance.
    - expect: The request form shows required date/type fields and the applicable balance information.
  2. Select an available leave type and valid future date range, enter a comment if supported, and submit.
    - expect: The leave request is created and appears in My Leave with the expected pending status and dates.

#### 5.2. Reject incomplete, reversed, and unavailable leave requests

**File:** `test-plans\scenarios\leave-apply-validation.spec.ts`

**Steps:**
  1. Submit an empty leave request, then test a reversed date range and a date range outside available balance.
    - expect: Required fields and invalid ranges are reported clearly.
    - expect: An unavailable or over-balance request is rejected or flagged according to policy and is not incorrectly approved.

#### 5.3. Filter leave list by date, status, leave type, employee, and subunit

**File:** `test-plans\scenarios\leave-list-filter.spec.ts`

**Steps:**
  1. Open Leave List and apply a valid date range with a status and leave type.
    - expect: Only matching leave records are returned.
  2. Add employee/subunit filters, try a no-match query, and select Reset.
    - expect: Combined filtering is accurate, no-match state is clear, and Reset restores the default search values.

#### 5.4. Approve or reject a pending leave request

**File:** `test-plans\scenarios\leave-approval-actions.spec.ts`

**Steps:**
  1. In an isolated manager/administrator fixture, find a pending test request and open its review action.
    - expect: The request details and available approval actions are displayed.
  2. Approve the request, then test rejection on a separate pending fixture request.
    - expect: Each request receives the selected final status and the list reflects the transition.

#### 5.5. Withdraw or cancel a leave request

**File:** `test-plans\scenarios\leave-cancel-withdraw.spec.ts`

**Steps:**
  1. Open My Leave and locate a cancellable test request.
    - expect: The request status and allowed actions are shown.
  2. Cancel the request and verify its resulting status and balance behavior.
    - expect: The request is no longer treated as pending/approved inappropriately and the balance reflects policy.

#### 5.6. Assign leave and validate required assignment fields

**File:** `test-plans\scenarios\leave-assign-valid-validation.spec.ts`

**Steps:**
  1. Open Assign Leave, select a test employee and leave type, and enter a valid date range.
    - expect: Employee suggestions and leave-type choices are selectable.
  2. Submit a valid assignment, then attempt an incomplete assignment in a separate run.
    - expect: The valid assignment is recorded; missing required values prevent creation and display validation.

### 6. Time and timesheets

**Seed:** `tests\seed.spec.ts`

#### 6.1. View an employee timesheet

**File:** `test-plans\scenarios\time-timesheet-view.spec.ts`

**Steps:**
  1. Open Time > Timesheets, select a known test employee from the autocomplete, and select View.
    - expect: The selected employee's timesheet for the applicable period is displayed.

#### 6.2. Require an employee before viewing a timesheet

**File:** `test-plans\scenarios\time-timesheet-validation.spec.ts`

**Steps:**
  1. Open the timesheet selection page and select View without choosing an employee.
    - expect: Required employee validation is displayed and no unrelated timesheet is opened.

#### 6.3. Enter and submit a valid timesheet

**File:** `test-plans\scenarios\time-timesheet-submit.spec.ts`

**Steps:**
  1. In an isolated test account, open the current timesheet and enter valid project/activity time values for a permitted period.
    - expect: Time entries accept valid values and the total is calculated consistently.
  2. Submit the timesheet and inspect its status.
    - expect: The timesheet is submitted for the expected workflow action and the test state can be reset.

#### 6.4. Validate attendance punch-in and punch-out data

**File:** `test-plans\scenarios\time-attendance-validation.spec.ts`

**Steps:**
  1. Open Time > Attendance actions and inspect the punch-in/out form.
    - expect: Date/time and note fields render with expected defaults and required indicators.
  2. Test a valid punch sequence and invalid/missing time values using a disposable account.
    - expect: Valid attendance is recorded; invalid values are rejected and do not create malformed entries.

### 7. Recruitment

**Seed:** `tests\seed.spec.ts`

#### 7.1. Filter candidates by identity, vacancy, status, and stage

**File:** `test-plans\scenarios\recruitment-candidate-search.spec.ts`

**Steps:**
  1. Open Recruitment > Candidates and search using a known candidate or vacancy filter.
    - expect: Matching candidate records display the correct status and vacancy.
  2. Search for an impossible candidate and reset the filters.
    - expect: A clear no-results state appears and Reset restores the default candidate list.

#### 7.2. Add a candidate with valid contact details

**File:** `test-plans\scenarios\recruitment-add-candidate.spec.ts`

**Steps:**
  1. Open Recruitment > Candidates > Add and complete required candidate, contact, and vacancy information with unique test data.
    - expect: The candidate is saved and appears in the candidate list with the selected vacancy and initial status.

#### 7.3. Validate candidate fields and attachment constraints

**File:** `test-plans\scenarios\recruitment-candidate-validation.spec.ts`

**Steps:**
  1. Try saving a candidate with required fields missing and with an invalid email address.
    - expect: The form identifies each invalid or required value and does not save the invalid candidate.
  2. Upload an allowed resume and then test an unsupported or oversized file.
    - expect: The allowed document is attached; disallowed files are rejected with no partial invalid record.

#### 7.4. Search and manage test job vacancies

**File:** `test-plans\scenarios\recruitment-vacancies.spec.ts`

**Steps:**
  1. Open Recruitment > Vacancies and filter by job title, vacancy name, hiring manager, and status.
    - expect: Vacancy results match the selected filters and no-match input returns an empty state.
  2. Create a disposable vacancy with valid values, then edit and remove only that test vacancy.
    - expect: The vacancy persists after creation/edit and removal is limited to the disposable test record.

### 8. My Info self-service

**Seed:** `tests\seed.spec.ts`

#### 8.1. Update personal and contact details

**File:** `test-plans\scenarios\my-info-personal-contact.spec.ts`

**Steps:**
  1. Open My Info > Personal Details and update permitted fields with valid test values.
    - expect: The profile saves changes and displays the new values after navigation.
  2. Open Contact Details and update address/contact values with valid formats.
    - expect: Valid contact details persist and unrelated personal data remains unchanged.

#### 8.2. Add and edit an emergency contact

**File:** `test-plans\scenarios\my-info-emergency-contacts.spec.ts`

**Steps:**
  1. Open My Info > Emergency Contacts and add a contact with required name, relationship, and phone values.
    - expect: The contact is listed under the signed-in employee.
  2. Edit the contact, then test saving with required values missing.
    - expect: Valid edits persist and incomplete contact data is rejected.

#### 8.3. Add and validate a dependent record

**File:** `test-plans\scenarios\my-info-dependents.spec.ts`

**Steps:**
  1. Open My Info > Dependents, add a dependent with valid required details, and save.
    - expect: The dependent appears in the current employee's list.
  2. Test missing required values and remove only the test dependent.
    - expect: Invalid data is not saved and cleanup leaves pre-existing dependents untouched.

#### 8.4. Manage self-service profile attachments

**File:** `test-plans\scenarios\my-info-attachments.spec.ts`

**Steps:**
  1. Open My Info attachments and upload a small permitted file.
    - expect: The new attachment appears with accurate metadata.
  2. Try an invalid file type or oversized file.
    - expect: The upload is rejected and existing attachments remain unchanged.

### 9. Performance

**Seed:** `tests\seed.spec.ts`

#### 9.1. Search employee performance reviews

**File:** `test-plans\scenarios\performance-review-search.spec.ts`

**Steps:**
  1. Open Performance > Employee Reviews and search by known employee, review period, or status.
    - expect: Matching reviews appear with the expected employee and review state.
  2. Search for a nonexistent review and reset filters.
    - expect: A no-records state is displayed and Reset restores default results.

#### 9.2. Create and complete a performance review

**File:** `test-plans\scenarios\performance-review-lifecycle.spec.ts`

**Steps:**
  1. In an isolated test fixture, open the review workflow and create a review for a test employee using valid dates and reviewer values.
    - expect: The review is created with the selected employee, reviewer, and period.
  2. Complete the self-review and manager-review stages using valid ratings/comments.
    - expect: The review advances through the expected states and submitted values remain visible.

#### 9.3. Validate performance review dates and required evaluation values

**File:** `test-plans\scenarios\performance-review-validation.spec.ts`

**Steps:**
  1. Attempt to create a review with required fields missing and with an invalid date range.
    - expect: Required-field and date validation appear and no invalid review is created.
  2. Attempt to submit an evaluation without required ratings or comments.
    - expect: The evaluation is not submitted until required fields are valid.

### 10. Directory

**Seed:** `tests\seed.spec.ts`

#### 10.1. Search directory by employee attributes

**File:** `test-plans\scenarios\directory-search.spec.ts`

**Steps:**
  1. Open Directory and filter by a known employee name, job title, or location where available.
    - expect: Matching employee cards show the correct identity and available job/location details.
  2. Search a nonexistent employee and reset.
    - expect: The no-results state is clear and Reset restores the directory listing.

#### 10.2. Open a directory employee card

**File:** `test-plans\scenarios\directory-profile-navigation.spec.ts`

**Steps:**
  1. Select a visible employee card from Directory.
    - expect: The selected employee's details are opened or expanded, with no identity mismatch.
  2. Return to the directory results.
    - expect: The prior search context is preserved or restored consistently.

### 11. Maintenance authorization

**Seed:** `tests\seed.spec.ts`

#### 11.1. Require administrator re-authentication for maintenance

**File:** `test-plans\scenarios\maintenance-reauth-cancel.spec.ts`

**Steps:**
  1. Log in and open Maintenance.
    - expect: An Administrator Access prompt explains that credentials are required for a critical function.
  2. Cancel without entering credentials.
    - expect: The maintenance operation is not entered and no records are changed.

#### 11.2. Reject invalid maintenance re-authentication

**File:** `test-plans\scenarios\maintenance-invalid-reauth.spec.ts`

**Steps:**
  1. Open Maintenance and submit an incorrect password at the administrator confirmation prompt.
    - expect: Access is denied with a clear message and no maintenance data is changed.

### 12. Claim expense workflows

**Seed:** `tests\seed.spec.ts`

#### 12.1. Submit a valid expense claim

**File:** `test-plans\scenarios\claim-submit-valid.spec.ts`

**Steps:**
  1. Open Claim > Submit Claim, choose a valid event and currency, and complete required claim details.
    - expect: The claim form accepts valid values and permits adding an expense line.
  2. Add an expense with valid date, category, amount, and description, then submit.
    - expect: A claim reference is generated and the claim appears in My Claims with the expected initial status and amount.

#### 12.2. Validate incomplete and invalid expense claims

**File:** `test-plans\scenarios\claim-submit-validation.spec.ts`

**Steps:**
  1. Submit a claim without required event/currency/expense details and with invalid amount or date values.
    - expect: Required and format validation is shown; invalid claims are not submitted.

#### 12.3. Search employee claims and inspect claim details

**File:** `test-plans\scenarios\claim-list-search.spec.ts`

**Steps:**
  1. Open Employee Claims or My Claims and filter by employee, reference, status, and date where available.
    - expect: Search results match the filters and include the expected reference, status, currency, and amount.
  2. Open View Details for a test claim.
    - expect: The detail view shows the selected claim and its expense lines without mixing records.

#### 12.4. Approve or reject a submitted claim

**File:** `test-plans\scenarios\claim-review-decision.spec.ts`

**Steps:**
  1. In an isolated reviewer fixture, open a submitted test claim and select the available review action.
    - expect: The claim details and permitted approval/rejection actions are displayed.
  2. Approve one test claim and reject a separate test claim with a reason if required.
    - expect: Each claim transitions to the selected status and the status is reflected in the claim list.

#### 12.5. Assign a claim to an employee

**File:** `test-plans\scenarios\claim-assign-validation.spec.ts`

**Steps:**
  1. Open Claim > Assign Claim, select an employee, and enter required event and claim data.
    - expect: Employee autocomplete and required claim inputs function correctly.
  2. Save valid test data, then test an incomplete assignment in a separate run.
    - expect: The valid claim is assigned to the selected employee; incomplete data is rejected.

### 13. Buzz social feed

**Seed:** `tests\seed.spec.ts`

#### 13.1. Publish a text post

**File:** `test-plans\scenarios\buzz-text-post.spec.ts`

**Steps:**
  1. Open Buzz, enter unique non-sensitive test text in What's on your mind?, and select Post.
    - expect: The post appears in the feed with the signed-in author and current timestamp.
  2. Refresh Buzz and locate the test post.
    - expect: The saved post remains visible exactly once.

#### 13.2. Prevent empty Buzz posts

**File:** `test-plans\scenarios\buzz-empty-post.spec.ts`

**Steps:**
  1. Leave the post editor blank and select Post.
    - expect: The application prevents a blank post or displays appropriate validation; no empty feed item is created.

#### 13.3. Share permitted media and reject invalid uploads

**File:** `test-plans\scenarios\buzz-attachment-validation.spec.ts`

**Steps:**
  1. Open Share Photos or Share Video, attach a supported small test file, and submit a test post.
    - expect: Supported media is attached and appears with the post.
  2. Attempt unsupported or oversized media.
    - expect: The invalid upload is rejected with a clear message and no broken post is published.

#### 13.4. React to and comment on a Buzz post

**File:** `test-plans\scenarios\buzz-reactions-comments.spec.ts`

**Steps:**
  1. Open a disposable test post and add a reaction and a unique comment.
    - expect: The reaction state and comment count/content update for the correct post.
  2. Remove the reaction or delete the test comment if supported.
    - expect: The post returns to its prior reaction/comment state without affecting other posts.

#### 13.5. Switch between Buzz feed sorting modes

**File:** `test-plans\scenarios\buzz-feed-sorting.spec.ts`

**Steps:**
  1. Select Most Recent Posts, Most Liked Posts, and Most Commented Posts.
    - expect: Each mode loads a feed ordered by the selected criterion and remains usable when records are sparse.
