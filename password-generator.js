const generatePassword = require('generate-password');

function generateRandomPassword() {
  return generatePassword.generate({
    length: 12,
    numbers: true,
    symbols: true,
    uppercase: true,
    lowercase: true
  });
}

const password = generateRandomPassword();
console.log(password);