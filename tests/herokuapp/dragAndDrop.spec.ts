import {test, expect} from '../../fixtures/appFixtures';

test.describe('Handle drag and drop Tests', () => {
    test.beforeEach(async ({ herokuAppPage }) => {
        await herokuAppPage.navigateTo();
        await expect(herokuAppPage.herokuappHeaderText).toBeVisible();
        await expect(herokuAppPage.herokuappHeaderText).toHaveText('Welcome to the-internet');
        //navigate to Drag and Drop page
        await herokuAppPage.navigateToDragAndDropPage();
        await expect(herokuAppPage.dragAndDropHeader).toBeVisible();
        await expect(herokuAppPage.dragAndDropHeader).toHaveText('Drag and Drop');
    });

    test('should perform drag and drop', async ({ herokuAppPage }) => {
        const sourceSelector = '#column-a';
        const targetSelector = '#column-b'; 
        await herokuAppPage.dragAndDrop(sourceSelector, targetSelector);
        const sourceText = await herokuAppPage.getColumnAText();
        const targetText = await herokuAppPage.getColumnBText();
        expect(sourceText).toBe('B');
        expect(targetText).toBe('A');
    });

test('should perform drag and drop using mouse events', async ({ herokuAppPage }) => {
    const sourceSelector = '#column-a';
    const targetSelector = '#column-b'; 
    await herokuAppPage.dragAndDropUsingMouseEvents(sourceSelector, targetSelector);
    const sourceText = await herokuAppPage.getColumnAText();
    const targetText = await herokuAppPage.getColumnBText();
    expect(sourceText).toBe('B');
    expect(targetText).toBe('A');
});


});