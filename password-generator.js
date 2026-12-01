// Exercise 4: Generate a random password with the generate-password package.
const passwordGenerator = require("generate-password");

function generateRandomPassword() {
  return passwordGenerator.generate({
    length: 12,
    numbers: true,
    symbols: true,
    uppercase: true,
    lowercase: true,
    strict: true,
  });
}

console.log("Generated password:", generateRandomPassword());
