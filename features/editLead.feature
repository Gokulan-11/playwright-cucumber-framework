Feature: To Edit the already Created Lead in Leaftaps CRM

  Background:
    Given Load the Leaftaps login page
    When Enter the username as "democsr"
    And Enter the password as "crmsfa"
    And Click on the Login button

    @EditLead
    Scenario: Verify edit lead functionality in Leaftaps
        When Click on CRMSFA link
        And Click on the Leads tab for Edit Lead
        And Click on the Find Leads link
        And Enter the first name as "Gokul"
        And Click on the Find Leads button
        And Click on the Corresponding Lead with First Name as "Gokul"
        And Click on the Edit button
        And Enter the Description as "Edited Description"
        And Click on the Update button
        Then Verify that the title contains "View Lead" after lead is edited
        Then Verify that the Description is updated with "Edited Description" after lead is edited

        
 
   