const { faker } = require('@faker-js/faker');

const userData = {
    firstName : "Tester",
    lastName : "QA",
    date : (() => {
      const date = faker.date.birthdate({ min: 18, max: 60, mode: 'age' });
      return `${String(date.getMonth() + 1).padStart(2, '0')}/${
        String(date.getDate()).padStart(2, '0')}/${date.getFullYear()}`;
    })(),
    feet : faker.number.int({ min: 5, max: 6 }).toString(),
    inches : faker.number.int({ min: 5, max: 11 }).toString(),
    weight : faker.number.int({ min: 165, max: 200 }).toString(),
    houseAddress : faker.number.int({ min: 100, max: 999 }).toString(),
    phoneNumber: '(222)-222-2222',
    income : faker.number.int({ min: 10000, max: 50000 }).toString(),
    saving : "0",
    mortgageBal : "0",
    debt : "0",
    quotevalue : "50.58",
    marijuana : faker.number.int({ min: 0, max: 7 }).toString(),
    drinks : faker.number.int({ min: 0, max: 14 }).toString(),
    optionYes : "Yes",
    optionNo : "No",
    passportNo : "AB123456",
    healthNo: "123456789",
    licenseNo: "AA1234",
    cardName : "Test Card", 
    cardNo : "4111 1111 1111 1111", 
    expiryDate : "01/2027",
    cvv : "213",
    accountHolderName : "Test Account", 
    transitNo : "001", 
    institutionNo : "030800", 
    accountNo : "1234567", 
    bankName : "Test Bank"
  };
  
  module.exports = {
    userData
  };