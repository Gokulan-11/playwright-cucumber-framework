import { Then, When } from '@cucumber/cucumber';
import assert from 'node:assert/strict';
import { CustomWorld } from '../hooks/custom-world';

const cancelQuotePage = (world: CustomWorld) => {
    if (!world.cancelQuotePage) throw new Error('Cancel quote page is not initialized');
    return world.cancelQuotePage;
};

When('Click on the Quotes tab for Cancel Quote', async function (this: CustomWorld): Promise<void> {
    await cancelQuotePage(this).openQuotes();
});

When('Capture the respective Quote ID', async function (this: CustomWorld): Promise<void> {
    this.quoteName = await cancelQuotePage(this).getQuoteName();
    console.log('Captured Quote ID:', this.quoteName);
});

When('Click on the respective Quote ID link', async function (this: CustomWorld): Promise<void> {
    await cancelQuotePage(this).clickOnQuoteIdLink();
});

When('Click on the Cancel Quote button', async function (this: CustomWorld): Promise<void> {
    await cancelQuotePage(this).clickOnCancelQuoteButton();
});

When('Verify the status of the quote is changed to "Cancelled" after quote is cancelled', async function (this: CustomWorld): Promise<void> {
    await cancelQuotePage(this).verifyCancelledStatus();
});

When('Click on the My Quote button', async function (this: CustomWorld): Promise<void> {
    await cancelQuotePage(this).clickOnMyQuoteButton();
});

Then('Verify that the Cancelled quote is removed from the My Quote list after quote is cancelled', async function (this: CustomWorld): Promise<void> {
    await cancelQuotePage(this).verifyCancelledQuoteRemoved(this.quoteName);
});

