import { PlaywrightWrapper } from '../utils/wrapper';

export class QuotePage {
    private readonly quotesTab;
    private readonly createQuoteLink;
    private readonly quoteNameInput;
    private readonly accountNameInput;
    private readonly productStoreSelect;
    private readonly salesChannelSelect;
    private readonly createQuoteButton;

    constructor(private readonly wrapper: PlaywrightWrapper) {
        const page = wrapper.page;
        this.quotesTab = page.getByRole('link', { name: 'Quotes', exact: true });
        this.createQuoteLink = page.getByRole('link', { name: 'Create Quote', exact: true });
        this.quoteNameInput = page.locator('#quoteName');
        this.accountNameInput = page.locator('#ComboBox_partyId');
        this.productStoreSelect = page.locator('#productStoreId');
        this.salesChannelSelect = page.locator('#salesChannelEnumId');
        this.createQuoteButton = page.getByRole('button', { name: 'Create Quote', exact: true });
    }

    async openQuotes(): Promise<void> { await this.quotesTab.click(); }
    async openCreateQuote(): Promise<void> { await this.createQuoteLink.click(); }
    async enterQuoteName(value: string): Promise<void> { await this.quoteNameInput.fill(value); }

    async enterAccountName(value: string): Promise<void> {
        const account = this.accountNameInput;

        // Click the Account field
        await account.click({ force: true });

        // Type the account name
        await this.wrapper.page.keyboard.type(value);

        // Wait for the autocomplete suggestion
        const suggestion = this.wrapper.page.getByText(
            new RegExp(`^${value}.*\\(\\d+\\)$`)
        );

        await suggestion.waitFor({
            state: 'visible',
            timeout: 10000
        });

        // Click the matching account
        await suggestion.click();

    }

    async selectProductStore(value: string): Promise<void> { await this.productStoreSelect.selectOption(value); }
    async selectSalesChannel(value: string): Promise<void> { await this.salesChannelSelect.selectOption(value); }
    async submit(): Promise<void> { await this.createQuoteButton.click(); }
    async title(): Promise<string> { return this.wrapper.getTitle(); }
}