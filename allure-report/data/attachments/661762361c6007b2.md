# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: herokuapp\downloadFile.spec.ts >> Handle File Download Tests >> should download a file
- Location: tests\herokuapp\downloadFile.spec.ts:14:5

# Error details

```
TimeoutError: page.waitForEvent: Timeout 10000ms exceeded while waiting for event "download"
=========================== logs ===========================
waiting for event "download"
============================================================
```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - link "Skip to content" [ref=f1e2] [cursor=pointer]:
    - /url: "#content"
  - 'link "The Internet: home" [ref=f1e3] [cursor=pointer]':
    - /url: /
    - text: The Internet powered by Sauce Labs
  - region "Messages" [ref=f1e5]
  - main [ref=f1e7]:
    - generic [ref=f1e8]:
      - heading "File Downloader" [level=3] [ref=f1e9]
      - link "1102__________.png" [ref=f1e10] [cursor=pointer]:
        - /url: download/1102__________.png
      - link "1Mb.dat" [ref=f1e11] [cursor=pointer]:
        - /url: download/1Mb.dat
      - link "Images.txt" [ref=f1e12] [cursor=pointer]:
        - /url: download/Images.txt
      - link "aiqa-note.txt" [ref=f1e13] [cursor=pointer]:
        - /url: download/aiqa-note.txt
      - link "asm-upload.txt" [ref=f1e14] [cursor=pointer]:
        - /url: download/asm-upload.txt
      - link "bb.txt" [ref=f1e15] [cursor=pointer]:
        - /url: download/bb.txt
      - link "chooser-test.txt" [ref=f1e16] [cursor=pointer]:
        - /url: download/chooser-test.txt
      - link "code.txt" [ref=f1e17] [cursor=pointer]:
        - /url: download/code.txt
      - link "dummy_test_file_genl_PMOLGeneralNelson_TestFile_new_txt_45031009_GENNEL04_20250617015141173_39873245_20250617015423052.xml" [ref=f1e18] [cursor=pointer]:
        - /url: download/dummy_test_file_genl_PMOLGeneralNelson_TestFile_new_txt_45031009_GENNEL04_20250617015141173_39873245_20250617015423052.xml
      - link "dynamic-content.txt" [ref=f1e19] [cursor=pointer]:
        - /url: download/dynamic-content.txt
      - link "file-transfer-upload.txt" [ref=f1e20] [cursor=pointer]:
        - /url: download/file-transfer-upload.txt
      - link "file2.txt" [ref=f1e21] [cursor=pointer]:
        - /url: download/file2.txt
      - link "file_1.txt" [ref=f1e22] [cursor=pointer]:
        - /url: download/file_1.txt
      - link "fl7-upload-test.txt" [ref=f1e23] [cursor=pointer]:
        - /url: download/fl7-upload-test.txt
      - link "hello.txt" [ref=f1e24] [cursor=pointer]:
        - /url: download/hello.txt
      - link "image.png" [ref=f1e25] [cursor=pointer]:
        - /url: download/image.png
      - link "note.txt" [ref=f1e26] [cursor=pointer]:
        - /url: download/note.txt
      - link "qa-2274.txt" [ref=f1e27] [cursor=pointer]:
        - /url: download/qa-2274.txt
      - link "red-apple-white-table.png" [ref=f1e28] [cursor=pointer]:
        - /url: download/red-apple-white-table.png
      - link "sample.csv" [ref=f1e29] [cursor=pointer]:
        - /url: download/sample.csv
      - link "sample.json" [ref=f1e30] [cursor=pointer]:
        - /url: download/sample.json
      - link "sample.pdf" [ref=f1e31] [cursor=pointer]:
        - /url: download/sample.pdf
      - link "sample.txt" [ref=f1e32] [cursor=pointer]:
        - /url: download/sample.txt
      - link "shopping_list.txt" [ref=f1e33] [cursor=pointer]:
        - /url: download/shopping_list.txt
      - link "some-file.txt" [ref=f1e34] [cursor=pointer]:
        - /url: download/some-file.txt
      - link "stress-test.txt" [ref=f1e35] [cursor=pointer]:
        - /url: download/stress-test.txt
      - link "test-upload.txt" [ref=f1e36] [cursor=pointer]:
        - /url: download/test-upload.txt
      - link "test.pdf" [ref=f1e37] [cursor=pointer]:
        - /url: download/test.pdf
      - link "test.txt" [ref=f1e38] [cursor=pointer]:
        - /url: download/test.txt
      - link "testUpload.json" [ref=f1e39] [cursor=pointer]:
        - /url: download/testUpload.json
      - link "text1.txt" [ref=f1e40] [cursor=pointer]:
        - /url: download/text1.txt
      - link "textfile.txt" [ref=f1e41] [cursor=pointer]:
        - /url: download/textfile.txt
      - link "ui-notes.txt" [ref=f1e42] [cursor=pointer]:
        - /url: download/ui-notes.txt
      - link "upload-me.txt" [ref=f1e43] [cursor=pointer]:
        - /url: download/upload-me.txt
      - link "upload-test.txt" [ref=f1e44] [cursor=pointer]:
        - /url: download/upload-test.txt
      - link "upload_sample.txt" [ref=f1e45] [cursor=pointer]:
        - /url: download/upload_sample.txt
      - link "wisp-______.txt" [ref=f1e46] [cursor=pointer]:
        - /url: download/wisp-______.txt
  - contentinfo [ref=f1e47]:
    - generic [ref=f1e49]:
      - text: Powered by
      - link "Elemental Selenium" [ref=f1e50] [cursor=pointer]:
        - /url: https://elementalselenium.com/
      - text: and
      - link "Sauce Labs" [ref=f1e51] [cursor=pointer]:
        - /url: https://saucelabs.com/
```

# Test source

```ts
  35  | 
  36  |     //navigate to the JavaScript Alerts page
  37  |     async navigateToJavaScriptAlertsPage(): Promise<void> {
  38  |         await this.javascriptAlertsLink.click();
  39  |     }
  40  | 
  41  |     //click the simple alert button
  42  |     async clickSimpleAlertButton(): Promise<void> {
  43  |         await this.simpleAlertButton.click();
  44  |     }
  45  |     //click the confirm alert button
  46  |     async clickConfirmAlertButton(): Promise<void> {
  47  |         await this.confirmAlertButton.click();
  48  |     }
  49  |     //click the prompt alert button
  50  |     async clickPromptAlertButton(): Promise<void> {
  51  |         await this.promptAlertButton.click();
  52  |     }
  53  | 
  54  |     //get result text after alert is handled
  55  |     async getResultText(): Promise<string> {
  56  |         const resultLocator = this.page.locator('#result');
  57  |         return await resultLocator.textContent() || '';
  58  |     }
  59  | 
  60  | //handle frames
  61  | 
  62  | async navigateToFramesPage(): Promise<void> {
  63  |     await this.page.getByRole('link', { name: 'Frames', exact: true }).click();
  64  | }
  65  | 
  66  | async navigateToNestedFramesPage(): Promise<void> {
  67  |     await this.page.getByRole('link', { name: 'Nested Frames', exact: true }).click();
  68  | 
  69  | }
  70  | 
  71  | async navigateToIFramesPage(): Promise<void> {
  72  |     await this.page.getByRole('link', { name: 'iFrame', exact: true }).click();
  73  | }
  74  | 
  75  | async getMiddleFrameText(): Promise<string> {
  76  |     const frameLocator = this.page.frameLocator('frame[name="frame-top"]').frameLocator('frame[name="frame-middle"]');
  77  |     const middleFrameText = await frameLocator.locator('#content').textContent();
  78  |     return middleFrameText?.trim() || '';
  79  | }
  80  | 
  81  | async getTextFromIFrame(): Promise<string> {
  82  |     const iframeLocator = this.page.frameLocator('#mce_0_ifr');
  83  |      const editorContent = iframeLocator.locator('body#tinymce>p');
  84  | 
  85  |     await expect(editorContent).toBeVisible();
  86  | 
  87  |     return (await editorContent.textContent())?.trim() ?? '';
  88  | }
  89  | //handling multiple windows
  90  | async navigateToMultipleWindowsPage(){
  91  |     await this.page.getByRole('link',{name:'Multiple Windows'}).click();
  92  | }
  93  | 
  94  | async clickClickHereLink(){
  95  |     await this.page.getByText('Click Here').click();
  96  | }
  97  | 
  98  | //handle file upload[
  99  | async navigateToFileUpload(){
  100 |     await this.page.getByRole('link',{name:'File Upload'}).click();
  101 | 
  102 | }
  103 | 
  104 | //single file upload
  105 | async uploadFile(fileName: string){
  106 |     const filePath = path.resolve(`testdata/${fileName}`);
  107 |     const fileInput = this.page.locator('#file-upload');
  108 |     await fileInput.setInputFiles(filePath);
  109 |     //click on upload button
  110 |     await this.page.locator('#file-submit').click();
  111 | }
  112 | 
  113 | //multiple files upload
  114 | async uploadMultipleFiles(fileNames: string[]){
  115 |     const filePaths = fileNames.map(fileName=>path.resolve(`testdata/${fileName}`));
  116 |     const fileInput = this.page.locator('#file-upload');
  117 |     await fileInput.setInputFiles(filePaths);
  118 |     //click on upload button
  119 |     await this.page.locator('#file-submit').click();
  120 | }
  121 | 
  122 | //get uploaded file name
  123 | async getUploadedFileName(){
  124 |     return (await this.page.locator('#uploaded-files').innerText()).trim();
  125 | }
  126 | 
  127 | //navigate to file download page
  128 | async navigateToFileDownloadPage(){
  129 |     await this.page.getByRole('link',{name:'File Download', exact: true}).click();
  130 | }
  131 | 
  132 | async downloadFile(fileName: string){
  133 |     const downloadLink = this.page.getByRole('link',{name:fileName});
  134 |     const [download] = await Promise.all([
> 135 |         this.page.waitForEvent('download'),
      |                   ^ TimeoutError: page.waitForEvent: Timeout 10000ms exceeded while waiting for event "download"
  136 |         downloadLink.click()
  137 |     ]);
  138 |     return download;
  139 | }
  140 | 
  141 | //drag and drop
  142 | async navigateToDragAndDropPage(){
  143 |     await this.page.getByRole('link',{name:'Drag and Drop'}).click();
  144 | }
  145 | 
  146 | async dragAndDrop(srcLocator: string, tgtLocator: string){
  147 |     const sourceLocator = this.page.locator(srcLocator);
  148 |     const targetLocator = this.page.locator(tgtLocator);
  149 |    
  150 |     await sourceLocator.dragTo(targetLocator);
  151 | }
  152 | 
  153 | async getColumnAText(): Promise<string> {
  154 | 
  155 |     return (await this.page.locator('#column-a header').textContent())?.trim() || '';
  156 | }
  157 | 
  158 | async getColumnBText(): Promise<string> {
  159 | 
  160 |     return (await this.page.locator('#column-b header').textContent())?.trim() || '';
  161 | }
  162 | 
  163 | //draga and drop using mouse events
  164 | async dragAndDropUsingMouseEvents(srcLocator: string, tgtLocator: string){
  165 |     const sourceLocator = this.page.locator(srcLocator);
  166 |     const targetLocator = this.page.locator(tgtLocator);
  167 |     await sourceLocator.hover();
  168 |    await this.page.mouse.down();
  169 |     await targetLocator.hover();
  170 |     await this.page.mouse.up();
  171 | }
  172 | //navigate to keypresses page
  173 | async navigateToKeyPressesPage(){
  174 |     await this.page.getByRole('link',{name:'Key Presses'}).click();
  175 | }
  176 | 
  177 | async pressKeys(key: string){
  178 |     await this.page.locator('#target').click();
  179 |     await this.page.keyboard.press(key);
  180 | }
  181 | 
  182 | 
  183 | async typeInInputField(text: string){
  184 |     await this.page.locator('#target').click();
  185 |     await this.page.keyboard.type(text);
  186 | }
  187 | 
  188 | async getResultTextForKeyPresses(): Promise<string> {
  189 |     return (await this.page.locator('#result').textContent())?.trim() || '';
  190 | }
  191 | 
  192 | async keyboardShortcutExample(){
  193 |  await this.page.locator('#target').click();
  194 |  await this.page.keyboard.type('Hello playwright');
  195 |  //CTRL+A
  196 |     await this.page.keyboard.down('Control');
  197 |     await this.page.keyboard.press('KeyA');
  198 |     await this.page.keyboard.up('Control');
  199 | 
  200 |     //ctrl+C
  201 |     await this.page.keyboard.down('Control');
  202 |     await this.page.keyboard.press('KeyC');
  203 |     await this.page.keyboard.up('Control');
  204 | 
  205 |     //ctrl+V
  206 |     await this.page.keyboard.down('Control');
  207 |     await this.page.keyboard.press('KeyV');
  208 |     await this.page.keyboard.up('Control');
  209 | 
  210 |     //using press method
  211 |     await this.page.locator('#target').click();
  212 |     await this.page.keyboard.type('Hello World');
  213 |     await this.page.keyboard.press('Control+KeyA');
  214 |     await this.page.keyboard.press('Control+KeyC');
  215 |     await this.page.keyboard.press('Control+KeyV');
  216 | }
  217 | 
  218 | }
  219 | 
```