const waitlistColumnNames = [
    "Main Delegate",
    "Co Delegate",
    "Email - Main Delegate",
    "Email - Co Delegate",
    "Phone - Main Delegate",
    "Phone - Co Delegate",
    "Mun Rank",
    "Committee",
    "Category",
    "Waitlist Reason"
  ];
  
   const committeeColumnNames = [
      'FULL NAME',
      'EMAIL',
      'PHONE',
      'MUN RANK',
      'COMMITTEE',
      'COUNTRY',
      'CATEGORY',
      'ALLOTMENT REASON',
      'EMAIL TIMESTAMP',  
      'EMAIL STATUS',  
      'EMAIL ACTIONS'
  
  
    ];
  
   const doubleDelegationCommitteeColumnNames = [
      'DELEGATE 1',
      'DELEGATE 2',
      'EMAIL - DELEGATE 1',
      'EMAIL - DELEGATE 2',
      'PHONE - DELEGATE 1',
      'PHONE - DELEGATE 2',
      'MUN RANK',
      'COMMITTEE',
      'COUNTRY',
      'CATEGORY',
      'ALLOTMENT REASON',
      'EMAIL TIMESTAMP',
      'EMAIL STATUS',
      'EMAIL ACTIONS'
  
    ];
    const pageList = ["DUP_CHK", "WAITLIST" ]
  
    module.exports = {
      waitlistColumnNames,
      committeeColumnNames,
      doubleDelegationCommitteeColumnNames,
      pageList
    }