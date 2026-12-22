import { Then, When } from '@cucumber/cucumber';
import assert from 'node:assert/strict';
import { CustomWorld } from '../hooks/custom-world';

const quotePage = (world: CustomWorld) => {
  if (!world.quotePage) throw new Error('Quote page is not initialized');
  return world.quotePage;
};

When('Click on the Quotes tab', async function (this: CustomWorld): Promise<void> {
  await quotePage(this).openQuotes();
});

When('Click on the Create Quote button', async function (this: CustomWorld): Promise<void> {
  await quotePage(this).openCreateQuote();
});

When('Enter the Quote name as {string}', async function (this: CustomWorld, quoteName: string): Promise<void> {
  await quotePage(this).enterQuoteName(quoteName);
});

When('Enter the account name as {string}', async function (this: CustomWorld, accountName: string): Promise<void> {
  await quotePage(this).enterAccountName(accountName);
});

When('Select the Product Store as {string}', async function (this: CustomWorld, productStore: string): Promise<void> {
  await quotePage(this).selectProductStore(productStore);
});

When('Select the Sales Channel as {string}', async function (this: CustomWorld, salesChannel: string): Promise<void> {
  await quotePage(this).selectSalesChannel(salesChannel);
});

When('Submit the Create Quote form', async function (this: CustomWorld): Promise<void> {
  await quotePage(this).submit();
});

Then('Verify that the title contains {string} after quote is created', async function (this: CustomWorld, expectedTitle: string): Promise<void> {
  assert.ok((await quotePage(this).title()).includes(expectedTitle));
});