import {test,expect} from '../../fixtures/appFixtures'


test.describe('Handle file upload', ()=>{

test.beforeEach(async ({herokuAppPage}) =>{
await herokuAppPage.navigateTo();
await herokuAppPage.navigateToFileUpload();
await expect(herokuAppPage.fileUploaderHeader).toBeVisible();
});

test('should upload a single file', async ({herokuAppPage})=>{
    const fileName = 'checkoutcsvdatadriven.csv';
    await herokuAppPage.uploadFile(fileName);
    const uploadedFileName = await herokuAppPage.getUploadedFileName();
    expect(uploadedFileName).toBe(fileName);
});

test.skip('should upload multiple file', async ({herokuAppPage})=>{
    const fileNames = ['checkoutcsvdatadriven.csv','checkoutData.json'];
    await herokuAppPage.uploadMultipleFiles(fileNames);
    const uploadedFileName = await herokuAppPage.getUploadedFileName();
    expect(uploadedFileName).toBe(fileNames.join('\n'));
});


});