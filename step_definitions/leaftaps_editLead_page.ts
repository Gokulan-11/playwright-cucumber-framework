import { Then, When } from '@cucumber/cucumber';
import assert from 'node:assert/strict';
import { CustomWorld } from '../hooks/custom-world';

const editLeadPage = (world: CustomWorld) => {
  if (!world.editLeadPage) throw new Error('Edit Lead page is not initialized');
  return world.editLeadPage;
};

When('Click on the Leads tab for Edit Lead', async function (this: CustomWorld): Promise<void> {
    await editLeadPage(this).openLeads();
});
    
When('Click on the Find Leads link', async function (this: CustomWorld): Promise<void> {
    await editLeadPage(this).openFindLeads();
});

When('Enter the first name as {string}', async function (this: CustomWorld, firstName: string): Promise<void> {
    await editLeadPage(this).enterFirstName(firstName);
});

When('Click on the Find Leads button', async function (this: CustomWorld): Promise<void> {
    await editLeadPage(this).clickOnFindLeadsButton();
});

When('Click on the Corresponding Lead with First Name as {string}', async function (this: CustomWorld, firstName: string): Promise<void> {
    await editLeadPage(this).clickOnLeadWithFirstName(firstName);
});

When('Click on the Edit button', async function (this: CustomWorld): Promise<void> {
    await editLeadPage(this).clickOnEditButton();
});

When('Enter the Description as {string}', async function (this: CustomWorld, description: string): Promise<void> {
    await editLeadPage(this).enterDescription(description);
});

When('Click on the Update button', async function (this: CustomWorld): Promise<void> {
    await editLeadPage(this).clickOnUpdateButton();
});

Then('Verify that the title contains {string} after lead is edited', async function (this: CustomWorld, expectedTitle: string): Promise<void> {
    const actualTitle = await editLeadPage(this).getTitle();
    assert.ok(actualTitle.includes(expectedTitle), `Expected title to contain "${expectedTitle}", but got "${actualTitle}"`);
});

Then('Verify that the Description is updated with {string} after lead is edited', async function (this: CustomWorld, expectedDescription: string): Promise<void> {
    const actualDescription = await editLeadPage(this).getDescription();
    assert.strictEqual(actualDescription, expectedDescription, `Expected description to be "${expectedDescription}", but got "${actualDescription}"`);
});