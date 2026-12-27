Feature: Negative Scenario login screen test


Scenario Outl:  Login screen negative Scenarios

Given User in the login screen

When login with valid "<username>" and invalid password "<password>"
Then verify the error message "<errormessage>" when invalid password is entered

#When login with invalid username "<username>" and valid password "<password>"
#Then verify the error message "<errormessage>" when invalid username is entered


#When login with no username "<username>" and valid password "<password>"
#Then verify the error message "<errormessage>" when blank username is passed

#When login with valid username "<username>" and no password "<password>"
#Then verify the error message "<errormessage>" when blank password is passed


Examples:
    |username        | password        | errormessage                                                               |
    | standard_user  | Invalidpassword | Epic sadface: Username and password do not match any user in this service  |

  #  |InvalidUserName | secret_sauce    | Epic sadface: Username and password do not match any user in this service  |

  #  |                | secret_sauce    | Epic sadface: Username is required                                         |

  #  | standard_user  |                 | Epic sadface: password is required                                         |

    


 




    