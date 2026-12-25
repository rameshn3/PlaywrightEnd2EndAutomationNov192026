import {Locator,Page,expect} from "@playwright/test";
import {BasePage} from "./basePage";
import path from 'path';

export class HerokuAppPage extends BasePage {
    private javascriptAlertsLink: Locator;
    private simpleAlertButton: Locator;
    private confirmAlertButton: Locator;
    private promptAlertButton: Locator;
    public herokuappHeaderText: Locator;
    public javascriptAlertsHeaderText: Locator;
    public framesHeaderText: Locator;
    public nestedFramesHeaderText: Locator;
    public openingNewWindowHeader:Locator;
    public fileUploaderHeader: Locator;
    public filedownloadHeader: Locator;
    public dragAndDropHeader: Locator;
    public keyPressesHeader: Locator;
    constructor(page: Page) {
        super(page);
        this.javascriptAlertsLink = page.getByRole('link', { name: 'JavaScript Alerts' });
        this.simpleAlertButton = page.getByRole('button', { name: 'Click for JS Alert' });
        this.confirmAlertButton = page.getByRole('button', { name: 'Click for JS Confirm' }); 
        this.promptAlertButton = page.getByRole('button', { name: 'Click for JS Prompt' });
        this.herokuappHeaderText = page.locator('h1');
        this.javascriptAlertsHeaderText = page.locator('h3');
        this.framesHeaderText = page.locator('h3').filter({ hasText: 'Frames' });
        this.nestedFramesHeaderText = page.locator('h3').filter({ hasText: 'An iFrame containing the TinyMCE WYSIWYG Editor' });
        this.openingNewWindowHeader = page.locator('h3').filter({hasText:'Opening a new window'});
        this.fileUploaderHeader = page.locator('h3').filter({hasText:'File Uploader'});
        this.filedownloadHeader = page.locator('h3').filter({hasText:'File Downloader'});
        this.dragAndDropHeader = page.locator('h3').filter({hasText:'Drag and Drop'});
        this.keyPressesHeader = page.locator('h3').filter({hasText:'Key Presses'});
    }

    //navigate to the JavaScript Alerts page
    async navigateToJavaScriptAlertsPage(): Promise<void> {
        await this.javascriptAlertsLink.click();
    }

    //click the simple alert button
    async clickSimpleAlertButton(): Promise<void> {
        await this.simpleAlertButton.click();
    }
    //click the confirm alert button
    async clickConfirmAlertButton(): Promise<void> {
        await this.confirmAlertButton.click();
    }
    //click the prompt alert button
    async clickPromptAlertButton(): Promise<void> {
        await this.promptAlertButton.click();
    }

    //get result text after alert is handled
    async getResultText(): Promise<string> {
        const resultLocator = this.page.locator('#result');
        return await resultLocator.textContent() || '';
    }

//handle frames

async navigateToFramesPage(): Promise<void> {
    await this.page.getByRole('link', { name: 'Frames', exact: true }).click();
}

async navigateToNestedFramesPage(): Promise<void> {
    await this.page.getByRole('link', { name: 'Nested Frames', exact: true }).click();

}

async navigateToIFramesPage(): Promise<void> {
    await this.page.getByRole('link', { name: 'iFrame', exact: true }).click();
}

async getMiddleFrameText(): Promise<string> {
    const frameLocator = this.page.frameLocator('frame[name="frame-top"]').frameLocator('frame[name="frame-middle"]');
    const middleFrameText = await frameLocator.locator('#content').textContent();
    return middleFrameText?.trim() || '';
}

async getTextFromIFrame(): Promise<string> {
    const iframeLocator = this.page.frameLocator('#mce_0_ifr');
     const editorContent = iframeLocator.locator('body#tinymce>p');

    await expect(editorContent).toBeVisible();

    return (await editorContent.textContent())?.trim() ?? '';
}
//handling multiple windows
async navigateToMultipleWindowsPage(){
    await this.page.getByRole('link',{name:'Multiple Windows'}).click();
}

async clickClickHereLink(){
    await this.page.getByText('Click Here').click();
}

//handle file upload[
async navigateToFileUpload(){
    await this.page.getByRole('link',{name:'File Upload'}).click();

}

//single file upload
async uploadFile(fileName: string){
    const filePath = path.resolve(`testdata/${fileName}`);
    const fileInput = this.page.locator('#file-upload');
    await fileInput.setInputFiles(filePath);
    //click on upload button
    await this.page.locator('#file-submit').click();
}

//multiple files upload
async uploadMultipleFiles(fileNames: string[]){
    const filePaths = fileNames.map(fileName=>path.resolve(`testdata/${fileName}`));
    const fileInput = this.page.locator('#file-upload');
    await fileInput.setInputFiles(filePaths);
    //click on upload button
    await this.page.locator('#file-submit').click();
}

//get uploaded file name
async getUploadedFileName(){
    return (await this.page.locator('#uploaded-files').innerText()).trim();
}

//navigate to file download page
async navigateToFileDownloadPage(){
    await this.page.getByRole('link',{name:'File Download', exact: true}).click();
}

async downloadFile(fileName: string){
    const downloadLink = this.page.getByRole('link',{name:fileName});
    const [download] = await Promise.all([
        this.page.waitForEvent('download'),
        downloadLink.click()
    ]);
    return download;
}

//drag and drop
async navigateToDragAndDropPage(){
    await this.page.getByRole('link',{name:'Drag and Drop'}).click();
}

async dragAndDrop(srcLocator: string, tgtLocator: string){
    const sourceLocator = this.page.locator(srcLocator);
    const targetLocator = this.page.locator(tgtLocator);
   
    await sourceLocator.dragTo(targetLocator);
}

async getColumnAText(): Promise<string> {

    return (await this.page.locator('#column-a header').textContent())?.trim() || '';
}

async getColumnBText(): Promise<string> {

    return (await this.page.locator('#column-b header').textContent())?.trim() || '';
}

//draga and drop using mouse events
async dragAndDropUsingMouseEvents(srcLocator: string, tgtLocator: string){
    const sourceLocator = this.page.locator(srcLocator);
    const targetLocator = this.page.locator(tgtLocator);
    await sourceLocator.hover();
   await this.page.mouse.down();
    await targetLocator.hover();
    await this.page.mouse.up();
}
//navigate to keypresses page
async navigateToKeyPressesPage(){
    await this.page.getByRole('link',{name:'Key Presses'}).click();
}

async pressKeys(key: string){
    await this.page.locator('#target').click();
    await this.page.keyboard.press(key);
}


async typeInInputField(text: string){
    await this.page.locator('#target').click();
    await this.page.keyboard.type(text);
}

async getResultTextForKeyPresses(): Promise<string> {
    return (await this.page.locator('#result').textContent())?.trim() || '';
}

async keyboardShortcutExample(){
 await this.page.locator('#target').click();
 await this.page.keyboard.type('Hello playwright');
 //CTRL+A
    await this.page.keyboard.down('Control');
    await this.page.keyboard.press('KeyA');
    await this.page.keyboard.up('Control');

    //ctrl+C
    await this.page.keyboard.down('Control');
    await this.page.keyboard.press('KeyC');
    await this.page.keyboard.up('Control');

    //ctrl+V
    await this.page.keyboard.down('Control');
    await this.page.keyboard.press('KeyV');
    await this.page.keyboard.up('Control');

    //using press method
    await this.page.locator('#target').click();
    await this.page.keyboard.type('Hello World');
    await this.page.keyboard.press('Control+KeyA');
    await this.page.keyboard.press('Control+KeyC');
    await this.page.keyboard.press('Control+KeyV');
}

}
