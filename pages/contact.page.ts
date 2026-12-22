import { PlaywrightWrapper } from '../utils/wrapper';

export class ContactPage {
  private readonly contactsTab;
  private readonly createContactLink;
  private readonly firstNameInput;
  private readonly lastNameInput;
  private readonly descriptionInput;
  private readonly createContactButton;

  constructor(private readonly wrapper: PlaywrightWrapper) {
    const page = wrapper.page;
    this.contactsTab = page.locator(`//a[text()="Contacts"]`);
    this.createContactLink = page.getByRole('link', { name: 'Create Contact', exact: true });
    this.firstNameInput = page.locator('#firstNameField');
    this.lastNameInput = page.locator('#lastNameField');
    this.descriptionInput = page.locator('#createContactForm_description');
    this.createContactButton = page.locator('input.smallSubmit');
  }

  async openContacts(): Promise<void> { await this.contactsTab.click(); }
  async openCreateContact(): Promise<void> { await this.createContactLink.click(); }
  async enterFirstName(value: string): Promise<void> { await this.firstNameInput.fill(value); }
  async enterLastName(value: string): Promise<void> { await this.lastNameInput.fill(value); }
  async enterDescription(value: string): Promise<void> { await this.descriptionInput.fill(value); }
  async create(): Promise<void> { await this.createContactButton.click(); }
  async title(): Promise<string> { return this.wrapper.getTitle(); }
}