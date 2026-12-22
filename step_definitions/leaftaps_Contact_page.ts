import { When, Then } from "@cucumber/cucumber";
import assert from 'node:assert/strict';
import { CustomWorld } from "../hooks/custom-world";
import { T } from "@faker-js/faker/dist/airline-BUL6NtOJ";

const contactPage = (world: CustomWorld) => {
  if (!world.contactPage) throw new Error('Contact page is not initialized');
  return world.contactPage;
};

When('Click on the Contacts tab', async function (this: CustomWorld): Promise<void> {
  await contactPage(this).openContacts();
});

When('Click on the Create Contact button', async function (this: CustomWorld): Promise<void> {
  await contactPage(this).openCreateContact();
});

When('Enter contact first name as {string}', async function (this: CustomWorld, firstName: string): Promise<void> {
  await contactPage(this).enterFirstName(firstName);
});

When('Enter contact last name as {string}', async function (this: CustomWorld, lastName: string): Promise<void> {
  await contactPage(this).enterLastName(lastName);
});

When('Enter contact description as {string}', async function (this: CustomWorld, description: string): Promise<void> {
  await contactPage(this).enterDescription(description);
});

When('Click on Create Contact button', async function (this: CustomWorld): Promise<void> {
  await contactPage(this).create();
});

Then('Verify that the title contains {string} after contact is created', async function (this: CustomWorld, expectedTitle: string): Promise<void> {
  assert.ok((await contactPage(this).title()).includes(expectedTitle));
});


