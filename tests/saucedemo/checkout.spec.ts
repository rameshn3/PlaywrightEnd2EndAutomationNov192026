
import { test, expect } from '../../fixtures/appFixtures';
import { readTestData } from '../../utils/dataReader';

// Define the type for checkout data
type CheckoutData = {
    firstName: string;
    lastName: string;
    postalCode: string;
};

// Read checkout data from JSON file
const checkoutData: CheckoutData =
    readTestData<CheckoutData>('./testdata/checkoutData.json');

test.describe('Checkout Page Tests', () => {

    // Precondition: Login and navigate to checkout page
    test.beforeEach(async ({
        loginPage,
        productPage,
        cartPage,
        checkoutPage
    }) => {

        await loginPage.navigateTo();
        await loginPage.login('STANDARD_USER');

        await expect(productPage.isProductPageLoaded())
            .resolves.toBe(true);

        await productPage.addProductToCartByIndex(0);
        await productPage.addProductToCartByName('Sauce Labs Bike Light');

        await productPage.navigateToShoppingCart();

        await expect(cartPage.isCartPageLoaded())
            .resolves.toBe(true);

        await cartPage.clickCheckoutButton();

        await expect(checkoutPage.isCheckoutPageLoaded())
            .resolves.toBe(true);
    });

    // Test 1: Verify successful order completion
    test('verify order completion flow', async ({ checkoutPage }) => {

        await checkoutPage.fillCheckoutInformation(
            checkoutData.firstName,
            checkoutData.lastName,
            checkoutData.postalCode
        );

        await checkoutPage.clickContinueButton();

        await expect(checkoutPage.isOverviewPageLoaded())
            .resolves.toBe(true);

        await checkoutPage.clickFinishButton();

        await expect(checkoutPage.checkoutTitle)
            .toHaveText('Checkout: Complete!');

        await expect(checkoutPage.successMessage)
            .toBeVisible();

        await checkoutPage.clickBackHomeButton();
    });

    // Test 2: Verify cancel button on checkout information page
    test('verify cancel button in checkout page navigates back to cart page',
        async ({ checkoutPage, cartPage }) => {

            await checkoutPage.clickCancelButton();

            await expect(cartPage.isCartPageLoaded())
                .resolves.toBe(true);
        }
    );

    // Test 3: Verify cancel button on checkout overview page
    test('verify cancel button in overview page navigates back to cart page',
        async ({ checkoutPage, cartPage }) => {

            await checkoutPage.fillCheckoutInformation(
                checkoutData.firstName,
                checkoutData.lastName,
                checkoutData.postalCode
            );

            await checkoutPage.clickContinueButton();

            await checkoutPage.clickCancelButton();

           
        }
    );

    // Postcondition: Logout after every test
    test.afterEach(async ({ loginPage, productPage }) => {

        await productPage.logout();

        await expect(loginPage.isSwagLabsLogoVisible())
            .resolves.toBe(true);
    });

});
