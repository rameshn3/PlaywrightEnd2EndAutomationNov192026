import {test,expect} from '../../fixtures/appFixtures';
import {FileWriter} from '../../utils/fileWriter';

test.describe('Cart Page Tests', () => {
    test.beforeEach(async ({ page, loginPage, productPage,cartPage }) => {
        await loginPage.navigateTo();
        await loginPage.login('STANDARD_USER');
        await expect(productPage.isProductPageLoaded()).resolves.toBe(true);
        await productPage.addProductToCartByIndex(0);
        await productPage.addProductToCartByName('Sauce Labs Bike Light');
        //get the number of products in the cart
        const numberOfProductsInCart = await productPage.getNumberOfProductsInCart();
        expect(numberOfProductsInCart).toBe(2);
        //write product count to the file
        FileWriter.writeToFile('./testdata/cartProductCount.txt', numberOfProductsInCart.toString());
        await productPage.navigateToShoppingCart();
        await expect(cartPage.isCartPageLoaded()).resolves.toBe(true);
    });

    test('Verify products in the cart', async ({ cartPage }) => {
        const productsInCart = await cartPage.getProductsInCart();
        expect(productsInCart).toContain('Sauce Labs Backpack');
        expect(productsInCart).toContain('Sauce Labs Bike Light');
    });

    test('Verify product price in the cart', async ({ cartPage }) => {
        const productPrice = await cartPage.getProductPriceInCartByName('Sauce Labs Backpack');
        expect(productPrice).toBe('29.99');
    });

    test('Verify product quantity in the cart', async ({ cartPage }) => {
        const productQuantity = await cartPage.getProductQuantityInCartByName('Sauce Labs Backpack');
        expect(productQuantity).toBe(1);
    });

    test('Remove product from the cart', async ({ cartPage }) => {
        await cartPage.removeProductFromCartByName('Sauce Labs Backpack');
        const isProductInCart = await cartPage.isProductInCart('Sauce Labs Backpack');
        expect(isProductInCart).toBe(false);
    });

    test('click checkout button navigates to checkout page', async ({ cartPage, checkoutPage }) => {
        await cartPage.clickCheckoutButton();
        await expect(checkoutPage.isCheckoutPageLoaded()).resolves.toBe(true);
    });

    test('click continue shopping button navigates back to product page', async ({ cartPage, productPage }) => {
        await cartPage.clickContinueShoppingButton();
        await expect(productPage.isProductPageLoaded()).resolves.toBe(true);
    }); 

    test.afterEach(async ({ loginPage, productPage }) => {
        //logout from the application
        
        await productPage.logout();

        await expect(loginPage.isSwagLabsLogoVisible()).resolves.toBe(true);
        
    });
});
