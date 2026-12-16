
import { test, expect } from '../../fixtures/appFixtures';
import { readCSVData } from '../../utils/csvReader';
//import { meta } from 'reporting-labs;

// Define the type for checkout data
type CheckoutData = {
    firstName: string;
    lastName: string;
    postalCode: string;
};

// Read checkout data from CSV file
const checkoutData: CheckoutData[] =
    readCSVData<CheckoutData>('./testdata/checkoutcsvdatadriven.csv');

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
         //   meta(priority=1, severity='critical', owner='QA Team', description='Verify order completion flow with data-driven approach using CSV data');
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
