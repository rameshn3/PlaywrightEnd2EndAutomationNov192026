import {test, expect} from '../../fixtures/appFixtures';

test.describe('Handle File Download Tests', () => {
    test.beforeEach(async ({herokuAppPage }) => {
        await herokuAppPage.navigateTo();
        await expect(herokuAppPage.herokuappHeaderText).toBeVisible();
        await expect(herokuAppPage.herokuappHeaderText).toHaveText('Welcome to the-internet');
        //navigate to File Download page
        await herokuAppPage.navigateToFileDownloadPage();
        await expect(herokuAppPage.filedownloadHeader).toBeVisible();
        await expect(herokuAppPage.filedownloadHeader).toHaveText('File Downloader');
    });

    test('should download a file', async ({ herokuAppPage }) => {
        const fileName = 'sample.pdf';
        const download = await herokuAppPage.downloadFile(fileName);
        const pathToDownloadedFile = await download.path();
        console.log('Downloaded file path:', pathToDownloadedFile);
        //store the downloaded file path in project directory
        await download.saveAs('testdata/downloadedFiles/' + fileName);
        console.log('File saved to:', 'testdata/downloadedFiles/' + fileName);
    });
});
