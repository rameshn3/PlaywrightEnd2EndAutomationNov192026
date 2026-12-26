import {test,expect} from '../../fixtures/appFixtures'


test.describe('Handle Multiple Windows', ()=>{

test.beforeEach(async ({herokuAppPage}) =>{
await herokuAppPage.navigateTo();
await herokuAppPage.navigateToMultipleWindowsPage();
await expect(herokuAppPage.openingNewWindowHeader).toBeVisible();
})

test('should handle multiple windows', async ({page, herokuAppPage})=>{

    const [newPage] = await Promise.all([
        page.waitForEvent('popup'), //wait for the new window popup
        herokuAppPage.clickClickHereLink() //click the link to open new window
    ]);

    await newPage.waitForLoadState(); //wait for the new page to load
    expect(newPage.url()).toBe('https://the-internet.herokuapp.com/windows/new');
    expect(await newPage.textContent('h3')).toBe('New Window');

    //close the child window
    await newPage.close();

    //verify the parent window is loaded or not
    expect(await herokuAppPage.openingNewWindowHeader.textContent()).toBe('Opening a new window');

});

});