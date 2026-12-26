import {test,expect} from '../../fixtures/appFixtures';

test.describe('Handle Alerts Tests', () => {
    test.beforeEach(async ({ page, herokuAppPage }) => {
        await herokuAppPage.navigateTo();
        await expect(herokuAppPage.herokuappHeaderText).toBeVisible();
        await expect(herokuAppPage.herokuappHeaderText).toHaveText('Welcome to the-internet');
        //navigate to JavaScript Alerts page
        await herokuAppPage.navigateToJavaScriptAlertsPage();
        await expect(herokuAppPage.javascriptAlertsHeaderText).toBeVisible();
        await expect(herokuAppPage.javascriptAlertsHeaderText).toHaveText('JavaScript Alerts');
    });

    test('should handle simple alert', async ({ page, herokuAppPage }) => {
        
        page.on('dialog', async dialog => {
            await expect(dialog.type()).toBe('alert');
            await expect(dialog.message()).toBe('I am a JS Alert');
            await dialog.accept();
        });

        await herokuAppPage.clickSimpleAlertButton();
        const resultText = await herokuAppPage.getResultText();
        await expect(resultText).toBe('You successfully clicked an alert');
    });

    test('should handle confirm alert with ok', async ({ page, herokuAppPage }) => {
        page.on('dialog', async dialog => {
            await expect(dialog.type()).toBe('confirm');
            await expect(dialog.message()).toBe('I am a JS Confirm');
            await dialog.accept();
        });

        await herokuAppPage.clickConfirmAlertButton();
        const resultText = await herokuAppPage.getResultText();
        await expect(resultText).toBe('You clicked: Ok');
    });

    test('should handle confirm alert with cancel', async ({ page, herokuAppPage }) => {
        page.on('dialog', async dialog => {
            await expect(dialog.type()).toBe('confirm');
            await expect(dialog.message()).toBe('I am a JS Confirm');
            await dialog.dismiss();
        });

        await herokuAppPage.clickConfirmAlertButton();
        const resultText = await herokuAppPage.getResultText();
        await expect(resultText).toBe('You clicked: Cancel');
    });

  

    test('should handle prompt alert with input', async ({ page, herokuAppPage }) => {
        const inputText = 'Playwright Test';
        page.on('dialog', async dialog => {
            await expect(dialog.type()).toBe('prompt');
            await expect(dialog.message()).toBe('I am a JS prompt');
            await dialog.accept(inputText);
        });

        await herokuAppPage.clickPromptAlertButton();
        const resultText = await herokuAppPage.getResultText();
        await expect(resultText).toBe(`You entered: ${inputText}`);
    });

    test('should handle prompt alert with cancel', async ({ page, herokuAppPage }) => {
        page.on('dialog', async dialog => {
            await expect(dialog.type()).toBe('prompt');
            await expect(dialog.message()).toBe('I am a JS prompt');
            await dialog.dismiss();
        });

        await herokuAppPage.clickPromptAlertButton();
        const resultText = await herokuAppPage.getResultText();
        await expect(resultText).toBe('You entered: null');
    });
});
