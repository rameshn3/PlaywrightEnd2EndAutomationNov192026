import {test, expect} from '../../fixtures/appFixtures';


test.describe('Handle Frames Tests', () => { 
    test.beforeEach(async ({ page, herokuAppPage }) => {
        await herokuAppPage.navigateTo();
        await expect(herokuAppPage.herokuappHeaderText).toBeVisible();
        await expect(herokuAppPage.herokuappHeaderText).toHaveText('Welcome to the-internet');
        //navigate to Frames page
        await herokuAppPage.navigateToFramesPage();
        await expect(herokuAppPage.framesHeaderText).toBeVisible();
        await expect(herokuAppPage.framesHeaderText).toHaveText('Frames');
    });

    test('should handle iframe and verify content', async ({ page, herokuAppPage }) => {
        // Click on the "iFrame" link to navigate to the iFrame page
        await herokuAppPage.navigateToIFramesPage();
        await expect(herokuAppPage.nestedFramesHeaderText).toBeVisible();
        const text= await herokuAppPage.getTextFromIFrame();
        await expect(text).toContain('Your content goes here.');
    });

    test('should handle normal frames', async({herokuAppPage})=>{
        await herokuAppPage.navigateToNestedFramesPage();
        const middleText = await herokuAppPage.getMiddleFrameText();
        await expect(middleText).toBe('MIDDLE')

    });
});