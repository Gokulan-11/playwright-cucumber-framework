Feature: Create Quote in Leaftaps CRM

  Background:
    Given Load the Leaftaps login page
    When Enter the username as "democsr"
    And Enter the password as "crmsfa"
    And Click on the Login button
 
    @CreateQuote
    Scenario: Verify quote creation functionality in Leaftaps
        When Click on CRMSFA link
        And Click on the Quotes tab
        And Click on the Create Quote button
        And Enter the Quote name as "Test-Quote"
        And Enter the account name as "Gokul"
        And Select the Product Store as "Demo Store #2"
        And Select the Sales Channel as "Web Channel"
        And Submit the Create Quote form
        Then Verify that the title contains "View Quote" after quote is created