
import { PlaywrightWrapper } from '../utils/wrapper';
import { expect } from '@playwright/test';

export class CancelQuotePage {

    private readonly quotesTab;
    private readonly quoteIdLink;
    private readonly cancelQuoteButton;
    private readonly verifyStatus;
    private readonly myQuoteButton;
    
    constructor(private readonly wrapper: PlaywrightWrapper) {

        const page = wrapper.page;

        this.quotesTab = page.getByRole('link', {
            name: 'Quotes',
            exact: true
        });

        this.quoteIdLink = page.locator('//tr[@class="rowWhite"]//a[1]');

        this.cancelQuoteButton = page.getByRole('link', {
            name: 'Cancel Quote',
            exact: true
        });

        this.verifyStatus = page.getByText('Cancelled', { exact: true });

        this.myQuoteButton = page.getByRole('link', {
            name: 'My Quotes',
            exact: true
        });
    }

    // Navigate to Quotes tab
    async openQuotes(): Promise<void> {
        await this.quotesTab.click();
    }

    // Capture the dynamically generated quote name
    async getQuoteName(): Promise<string> {
        return (await this.quoteIdLink.innerText()).trim();
    }

    // Click the quote ID link
    async clickOnQuoteIdLink(): Promise<void> {
        await this.quoteIdLink.click();
    }

    // Cancel the selected quote
    async clickOnCancelQuoteButton(): Promise<void> {
        await this.cancelQuoteButton.click();
    }

    // Verify that the status of the quote is changed to "Cancelled"
    async verifyCancelledStatus(): Promise<void> {
        await expect(this.verifyStatus).toHaveText('Cancelled');
    }

    // Navigate to My Quotes
    async clickOnMyQuoteButton(): Promise<void> {
        await this.myQuoteButton.click();
    }

    // Verify that the cancelled quote is removed
    async verifyCancelledQuoteRemoved(quoteName: string): Promise<void> {

        const cancelledQuote = this.wrapper.page.getByRole('link', {
            name: quoteName,
            exact: true
        });

        await expect(cancelledQuote).toHaveCount(0);
    }
}
