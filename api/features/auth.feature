Feature: Authentication API Tests (Signup & Login)

  Background:
    * url demoblazeUrl
    * def authData = read('../data/auth-data.json')
    * def userRandomn = karate.faker.firstName() + karate.faker.randomInt(1000, 9999)


  Scenario: Crear un nuevo usuario en signup
    Given path 'signup'
    And request { username: '#(userRandomn)', password: '#(userRandomn)' }
    When method post
    Then status 200
    And match response contains ""

  Scenario: Intentar crear un usuario ya existente
    Given path 'signup'
    And request { username: '#(authData[0].username)', password: '#(authData[0].password)' }
    When method post
    Then status 200
    And match response contains { errorMessage: 'This user already exist.' }

  Scenario: Usuario y password correcto en login
    Given path 'login'
    And request { username: '#(authData[0].username)', password: '#(authData[0].password)' }
    When method post
    Then status 200
    And match response contains "Auth_token"


  Scenario: Usuario y password incorrecto en login
    Given path 'login'
    And request { username: 'wronguser', password: 'wrongpass' }
    When method post
    Then status 200
    And match response contains { errorMessage: 'Wrong password.' }
