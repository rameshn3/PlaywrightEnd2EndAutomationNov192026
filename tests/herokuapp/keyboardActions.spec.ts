import {test, expect} from '../../fixtures/appFixtures';

test.describe('Handle keyboard actions Tests', () => {
    test.beforeEach(async ({ herokuAppPage }) => {
        await herokuAppPage.navigateTo();
        await expect(herokuAppPage.herokuappHeaderText).toBeVisible();
        await expect(herokuAppPage.herokuappHeaderText).toHaveText('Welcome to the-internet');
        //navigate to Key Presses page
        await herokuAppPage.navigateToKeyPressesPage();
        await expect(herokuAppPage.keyPressesHeader).toBeVisible();
        await expect(herokuAppPage.keyPressesHeader).toHaveText('Key Presses');
    });

    test('keyboard actions test', async ({ herokuAppPage }) => { 

        const keyMap =[
            {key:'Enter', expectedResult:'You entered: ENTER'},
            {key:'Tab', expectedResult:'You entered: TAB'},
            {key:'Shift', expectedResult:'You entered: SHIFT'},
            {key:'Control', expectedResult:'You entered: CONTROL'},
            {key:'Alt', expectedResult:'You entered: ALT'},
            {key:'Escape', expectedResult:'You entered: ESCAPE'},
        ]

        for(const item of keyMap){
            await herokuAppPage.pressKeys(item.key);
            const resultText = await herokuAppPage.getResultText();
            await expect(resultText).toBe(item.expectedResult);
        }
    });

    test('should perform shortcut example test', async ({ herokuAppPage }) => {
        // Perform a keyboard shortcut (e.g., Ctrl + A)
        await herokuAppPage.keyboardShortcutExample();
       
    });
       
    });