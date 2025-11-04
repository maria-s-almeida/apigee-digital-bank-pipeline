Feature: Invoke Apigee proxy
  As an API consumer
  I want to list available data
  So that I can better know my audience


Scenario: Without authentication I should not be able to get data
    Given I set test-header header to test_1
    When I GET /get
    Then response code should be 401
    * response body should be valid json
    * response body should contain FailedToResolveAPIKey


Scenario: I should not be able to get data on the /get path
    Given I configure authentication
    When I GET /get
    Then response code should be 400
    * response body should be valid json
    * response body should contain No API path found that matches request