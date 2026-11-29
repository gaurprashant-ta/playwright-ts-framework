import { createBdd } from 'playwright-bdd';
import { test } from '../../fixtures/fixtures';   // YOUR fixtures (two folders up)

const { Given, When, Then } = createBdd(test);

Given('I am on the products page', async ({ inventoryPage }) => {
 await inventoryPage.navigateToURL();
});

When('I add {string} to the cart', async ({ inventoryPage }, productName: string) => {
  await inventoryPage.addToCart(productName);
});

Then('the cart badge should show {string}', async ({ inventoryPage }, count: string) => {
  await inventoryPage.expectCartCount(count);
});


When('I remove {string} from the cart', async ({ cartPage}, productName: string) => {
  await cartPage.removeItemFromCart(productName);
  await cartPage.clickContinueShopping();
})
When('I open the cart',async ({ inventoryPage })=> {
   await inventoryPage.OpenCart();
})

Then('button should display {string} for {string}', async ({ inventoryPage }, buttonName: string,productName: string)  => {
   await inventoryPage.verifyButtonVisibility(productName ,buttonName);
})
