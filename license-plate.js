const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

/**
 * Calculates the nth license plate.
 * @param {number} n
 */
module.exports = function getLicensePlate(n) {
  // Find how many letters the license has
  let digitsCount = 6;
  let lettersCount = 0;
  while (true) {
    // A block is defined by the amount of numbers and letters
    // 6 digits (000000 to 999999) is 10^6
    // 5 digits and 1 letter (00000A to 99999Z) is 10^5 * 26
    // 4 digits and 2 letters (0000AA to 9999ZZ) is 10^4 * 26^2
    // And so on
    let blockSize = Math.pow(10, digitsCount) * Math.pow(26, lettersCount);

    if (n < blockSize) {
      // Within the block size, we can stop searching
      break;
    }

    // Try again with an added letter
    n -= blockSize;
    digitsCount--;
    lettersCount++;
  }

  let digits =
    digitsCount > 0
      ? // Calculate the digits value without the letters and pad it with zeroes
        Math.floor(n / Math.pow(26, lettersCount))
          .toString()
          .padStart(digitsCount, "0")
      : "";

  let letters = "";
  // Calculate the value of the letters
  let letterNumber = n % Math.pow(26, lettersCount);
  for (let i = 0; i < lettersCount; i++) {
    // Prepend the current letter
    letters = LETTERS[letterNumber % 26] + letters;
    // Calculate the next letter
    letterNumber = Math.floor(letterNumber / 26);
  }

  return digits + letters;
};
