Feature: Cancel Quote in Leaftaps CRM

  Background:
    Given Load the Leaftaps login page
    When Enter the username as "democsr"
    And Enter the password as "crmsfa"
    And Click on the Login button
 
    @CancelQuote
    Scenario: Verify quote cancellation functionality in Leaftaps
        When Click on CRMSFA link
        And Click on the Quotes tab for Cancel Quote
        And Capture the respective Quote ID
        And Click on the respective Quote ID link
        And Click on the Cancel Quote button
        And Verify the status of the quote is changed to "Cancelled" after quote is cancelled
        And Click on the My Quote button
        Then Verify that the Cancelled quote is removed from the My Quote list after quote is cancelled

