Feature: Create Contact in Leaftaps CRM

  Background:
    Given Load the Leaftaps login page
    When Enter the username as "democsr"
    And Enter the password as "crmsfa"
    And Click on the Login button
 
  @CreateContact
  Scenario: Verify contact creation functionality in Leaftaps
    When Click on CRMSFA link
    And Click on the Contacts tab
    And Click on the Create Contact button
    And Enter contact first name as "Matt bommer"
    And Enter contact last name as "Smith"
    And Enter contact description as "Playwright Automation Tester"
    And Click on Create Contact button
    Then Verify that the title contains "View Contact" after contact is created