# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: herokuapp\keyboardActions.spec.ts >> Handle keyboard actions Tests >> keyboard actions test
- Location: tests\herokuapp\keyboardActions.spec.ts:14:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "You entered: ENTER"
Received: ""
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
      - heading "Key Presses" [level=3] [ref=f2e9]
      - paragraph [ref=f2e10]: Key presses are often used to interact with a website (e.g., tab order, enter, escape, etc.). Press a key and see what you inputted.
      - textbox [ref=f2e12]
      - paragraph
  - contentinfo [ref=f2e13]:
    - generic [ref=f2e15]:
      - text: Powered by
      - link "Elemental Selenium" [ref=f2e16] [cursor=pointer]:
        - /url: https://elementalselenium.com/
      - text: and
      - link "Sauce Labs" [ref=f2e17] [cursor=pointer]:
        - /url: https://saucelabs.com/
```

# Test source

```ts
  1  | import {test, expect} from '../../fixtures/appFixtures';
  2  | 
  3  | test.describe('Handle keyboard actions Tests', () => {
  4  |     test.beforeEach(async ({ herokuAppPage }) => {
  5  |         await herokuAppPage.navigateTo();
  6  |         await expect(herokuAppPage.herokuappHeaderText).toBeVisible();
  7  |         await expect(herokuAppPage.herokuappHeaderText).toHaveText('Welcome to the-internet');
  8  |         //navigate to Key Presses page
  9  |         await herokuAppPage.navigateToKeyPressesPage();
  10 |         await expect(herokuAppPage.keyPressesHeader).toBeVisible();
  11 |         await expect(herokuAppPage.keyPressesHeader).toHaveText('Key Presses');
  12 |     });
  13 | 
  14 |     test('keyboard actions test', async ({ herokuAppPage }) => { 
  15 | 
  16 |         const keyMap =[
  17 |             {key:'Enter', expectedResult:'You entered: ENTER'},
  18 |             {key:'Tab', expectedResult:'You entered: TAB'},
  19 |             {key:'Shift', expectedResult:'You entered: SHIFT'},
  20 |             {key:'Control', expectedResult:'You entered: CONTROL'},
  21 |             {key:'Alt', expectedResult:'You entered: ALT'},
  22 |             {key:'Escape', expectedResult:'You entered: ESCAPE'},
  23 |         ]
  24 | 
  25 |         for(const item of keyMap){
  26 |             await herokuAppPage.pressKeys(item.key);
  27 |             const resultText = await herokuAppPage.getResultText();
> 28 |             await expect(resultText).toBe(item.expectedResult);
     |                                      ^ Error: expect(received).toBe(expected) // Object.is equality
  29 |         }
  30 |     });
  31 | 
  32 |     test('should perform shortcut example test', async ({ herokuAppPage }) => {
  33 |         // Perform a keyboard shortcut (e.g., Ctrl + A)
  34 |         await herokuAppPage.keyboardShortcutExample();
  35 |        
  36 |     });
  37 |        
  38 |     });
```