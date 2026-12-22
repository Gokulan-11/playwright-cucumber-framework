import { PlaywrightWrapper } from '../utils/wrapper';

export class EditLeadPage {
    private readonly leadsTab;
    private readonly findLeadsLink;
    private readonly firstNameInput;
    private readonly findLeadsButton;
    private readonly resultingLeadLink;
    private readonly editButton;
    private readonly descriptionInput;
    private readonly updateButton;

    constructor(private readonly wrapper: PlaywrightWrapper) {
        const page = wrapper.page;
        this.leadsTab = page.getByRole('link', { name: 'Leads', exact: true });
        this.findLeadsLink = page.getByRole('link', { name: 'Find Leads', exact: true });
        this.firstNameInput = page.getByRole('textbox', { name: 'First name:', exact: true });
        this.findLeadsButton = page.getByRole('button', { name: 'Find Leads', exact: true });
        this.resultingLeadLink = page.getByRole('link', { name: 'Gokul', exact: true });
        this.editButton = page.getByRole('link', { name: 'Edit', exact: true });
        this.descriptionInput = page.locator('#updateLeadForm_description');
        this.updateButton = page.getByRole('button', { name: 'Update', exact: true });
    }

    async openLeads(): Promise<void> { await this.leadsTab.click(); }
    async openFindLeads(): Promise<void> { await this.findLeadsLink.click(); }
    async enterFirstName(value: string): Promise<void> { await this.firstNameInput.fill(value); }
    async clickOnFindLeadsButton(): Promise<void> { await this.findLeadsButton.click(); }
    async clickOnLeadWithFirstName(firstName: string): Promise<void> {
        const leadLink = this.resultingLeadLink.locator(`text=${firstName}`);
        await leadLink.click();
    }
    async clickOnEditButton(): Promise<void> {
        await this.editButton.click();
    }
    async enterDescription(value: string): Promise<void> { await this.descriptionInput.fill(value); }
    async clickOnUpdateButton(): Promise<void> { await this.updateButton.click(); }
    async getTitle(): Promise<string> { return this.wrapper.getTitle(); }
    async getDescription(): Promise<string> {
        const descriptionValue = await this.descriptionInput.inputValue();
        return descriptionValue;
    }
    async getPageText(): Promise<string> {
    return this.wrapper.getText('body');
}

}