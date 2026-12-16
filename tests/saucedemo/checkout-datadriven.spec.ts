
import { test, expect } from '../../fixtures/appFixtures';
import { readTestData } from '../../utils/dataReader';

// Define the type for checkout data
type CheckoutData = {
    forEach(arg0:(data:any, index:any) =>void): unknown;
    firstName: string;
    lastName: string;
    postalCode: string;
};

// Read checkout data from JSON file
const checkoutData: CheckoutData =
    readTestData<CheckoutData[]>('./testdata/checkoutDataDriven.json');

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
    checkoutData.forEach((data, index) => {
        test(`verify order completion flow with data set ${index + 1}--${data.firstName} ${data.lastName} ${data.postalCode}`, async ({ checkoutPage }) => {
           await checkoutPage.fillCheckoutInformation(
            data.firstName,
            data.lastName,
            data.postalCode
        );

        await checkoutPage.clickContinueButton();

        await expect(checkoutPage.isOverviewPageLoaded()).toBeTruthy();
           
        await checkoutPage.clickFinishButton();

        await expect(checkoutPage.checkoutTitle)
            .toHaveText('Checkout: Complete!');

        await expect(checkoutPage.successMessage)
            .toBeVisible();

        await checkoutPage.clickBackHomeButton();
    });

   

    // Postcondition: Logout after every test
    test.afterEach(async ({ loginPage, productPage }) => {

        await productPage.logout();


    });

});
});
