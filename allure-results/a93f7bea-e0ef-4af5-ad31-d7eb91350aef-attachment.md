# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: herokuapp\handleFrames.spec.ts >> Handle Frames Tests >> should handle iframe and verify content
- Location: tests\herokuapp\handleFrames.spec.ts:15:5

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "Your content goes here."
Received string:    ""
```

# Page snapshot

```yaml
- generic [active] [ref=f2e1]:
  - link "Skip to content" [ref=f2e2] [cursor=pointer]:
    - /url: "#content"
  - 'link "The Internet: home" [ref=f2e3] [cursor=pointer]':
    - /url: /
    - text: The Internet powered by Sauce Labs
  - region "Messages" [ref=f2e5]
  - main [ref=f2e7]:
    - generic [ref=f2e8]:
      - heading "An iFrame containing the TinyMCE WYSIWYG Editor" [level=3] [ref=f2e9]
      - application [ref=f2e10]:
        - generic [ref=f2e11]:
          - generic:
            - menubar
            - group [ref=f2e12]:
              - group [ref=f2e13]
          - iframe [ref=f2e16]:
            - generic "Rich Text Area. Press ALT-0 for help." [ref=f3e1]:
              - paragraph [ref=f3e2]: Your content goes here.
          - generic [ref=f2e17]:
            - generic [ref=f2e18]:
              - navigation [ref=f2e19]
              - link "Powered by Tiny" [ref=f2e22]:
                - /url: https://www.tiny.cloud/powered-by-tiny?utm_campaign=poweredby&utm_source=tiny&utm_medium=referral&utm_content=v6
            - generic "Press the Up and Down arrow keys to resize the editor." [ref=f2e25]
  - contentinfo [ref=f2e29]:
    - generic [ref=f2e31]:
      - text: Powered by
      - link "Elemental Selenium" [ref=f2e32] [cursor=pointer]:
        - /url: https://elementalselenium.com/
      - text: and
      - link "Sauce Labs" [ref=f2e33] [cursor=pointer]:
        - /url: https://saucelabs.com/
```

# Test source

```ts
  1  | import {test, expect} from '../../fixtures/appFixtures';
  2  | 
  3  | 
  4  | test.describe('Handle Frames Tests', () => { 
  5  |     test.beforeEach(async ({ page, herokuAppPage }) => {
  6  |         await herokuAppPage.navigateTo();
  7  |         await expect(herokuAppPage.herokuappHeaderText).toBeVisible();
  8  |         await expect(herokuAppPage.herokuappHeaderText).toHaveText('Welcome to the-internet');
  9  |         //navigate to Frames page
  10 |         await herokuAppPage.navigateToFramesPage();
  11 |         await expect(herokuAppPage.framesHeaderText).toBeVisible();
  12 |         await expect(herokuAppPage.framesHeaderText).toHaveText('Frames');
  13 |     });
  14 | 
  15 |     test('should handle iframe and verify content', async ({ page, herokuAppPage }) => {
  16 |         // Click on the "iFrame" link to navigate to the iFrame page
  17 |         await herokuAppPage.navigateToIFramesPage();
  18 |         await expect(herokuAppPage.nestedFramesHeaderText).toBeVisible();
  19 |         const text= await herokuAppPage.getTextFromIFrame();
> 20 |         await expect(text).toContain('Your content goes here.');
     |                            ^ Error: expect(received).toContain(expected) // indexOf
  21 |     });
  22 | 
  23 |     test('should handle normal frames', async({herokuAppPage})=>{
  24 |         await herokuAppPage.navigateToNestedFramesPage();
  25 |         const middleText = await herokuAppPage.getMiddleFrameText();
  26 |         await expect(middleText).toBe('MIDDLE')
  27 | 
  28 |     });
  29 | });
```