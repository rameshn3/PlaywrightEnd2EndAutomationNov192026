import {test,expect} from '../../fixtures/appFixtures';

test.describe('Product Page Tests', () => {
    test.beforeEach(async ({loginPage,productPage}) => {
        await loginPage.navigateTo();
        await expect(loginPage.isSwagLabsLogoVisible()).resolves.toBe(true);
        await loginPage.login('STANDARD_USER');
        await expect(productPage.isProductPageLoaded()).resolves.toBe(true);
    });

    test('should display the products and verify products list', async ({productPage}) => {
        const count = await productPage.getNumberOfProducts();
         await expect(productPage.getProductItems()).toHaveCount(6);
        await expect(count).toBeGreaterThan(0);
    });

    test('should add a product to the cart and verify the cart count', async ({productPage}) => {
        await productPage.addProductToCartByIndex(0);
        await productPage.addProductToCartByIndex(1);
        const cartCount = await productPage.getNumberOfProductsInCart();
        await expect(cartCount).toBe(2);
    });

    test('should add all products to the cart and verify the cart count', async ({productPage}) => {
        await productPage.addAllProductsToCart();
        const cartCount = await productPage.getNumberOfProductsInCart();
        await expect(cartCount).toBe(6);
    });

    test('should add a product to the cart by name and verify the cart count', async ({productPage}) => {
        await productPage.addProductToCartByName('Sauce Labs Backpack');
        const cartCount = await productPage.getNumberOfProductsInCart();
        await expect(cartCount).toBe(1);
    });

    test('should remove a product from the cart by name and verify the cart count', async ({productPage}) => {
        await productPage.addProductToCartByName('Sauce Labs Backpack');
        await productPage.removeProductFromCartByName('Sauce Labs Backpack');
        const cartCount = await productPage.getNumberOfProductsInCart();
        await expect(cartCount).toBe(0);
    });

    test('should sort products by price low to high and verify the order', async ({productPage}) => {
        await productPage.sortProductsBy('Price (low to high)');
        const prices = await productPage.getProductPrices();
        const sortedPrices = [...prices].sort((a, b) => a - b);
        await expect(prices).toEqual(sortedPrices);
    });

    test('should sort products by price high to low and verify the order', async ({productPage}) => {
        await productPage.sortProductsBy('Price (high to low)');
        const prices = await productPage.getProductPrices();
        const sortedPrices = [...prices].sort((a, b) => b - a);
        await expect(prices).toEqual(sortedPrices);
    });

    test('should sort products by name A to Z and verify the order', async ({productPage}) => {
        await productPage.sortProductsBy('Name (A to Z)');
        const productNames = await productPage.getProductNames();
        const sortedNames = [...productNames].sort();
        await expect(productNames).toEqual(sortedNames);
    });

    test('should navigate to shopping cart and verify the cart page is loaded', async ({productPage}) => {
        await productPage.addProductToCartByName('Sauce Labs Backpack');
        await productPage.navigateToShoppingCart();
        const cartCount = await productPage.getNumberOfProductsInCart();
        await expect(cartCount).toBe(1);
    });

    test.afterEach(async ({productPage}) => {
        await productPage.logout();
    });
});