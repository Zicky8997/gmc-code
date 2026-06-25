const readline = require("readline");
const {
  isLeapYear,
  getTicketPrice,
  getClothingAdvice,
  fibonacci,
  isPalindromeRecursive,
  power,
} = require("./exercises");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function ask(question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => resolve(answer.trim()));
  });
}

function showMenu() {
  console.log("\n=== Decision + Recursion Exercises Menu ===");
  console.log("1. Leap Year Checker");
  console.log("2. Ticket Pricing");
  console.log("3. Weather Clothing Adviser");
  console.log("4. Fibonacci (recursive)");
  console.log("5. Palindrome Checker (recursive)");
  console.log("6. Power Function (recursive)");
  console.log("0. Exit");
}

async function runOption(choice) {
  switch (choice) {
    case "1": {
      const year = Number(await ask("Enter a year: "));
      const leap = isLeapYear(year);
      console.log(leap ? `${year} is a leap year.` : `${year} is not a leap year.`);
      break;
    }
    case "2": {
      const age = Number(await ask("Enter your age: "));
      const price = getTicketPrice(age);
      console.log(`The ticket price is $${price}.`);
      break;
    }
    case "3": {
      const temperature = Number(await ask("Enter the current temperature: "));
      const rainingInput = (await ask("Is it raining? (yes/no): ")).toLowerCase();
      const isRaining = rainingInput === "yes" || rainingInput === "y";
      const advice = getClothingAdvice(temperature, isRaining);
      console.log(`Advice: ${advice}`);
      break;
    }
    case "4": {
      const n = Number(await ask("Enter n for Fibonacci: "));
      const value = fibonacci(n);
      console.log(`Fibonacci(${n}) = ${value}`);
      break;
    }
    case "5": {
      const text = await ask("Enter a text: ");
      const result = isPalindromeRecursive(text);
      console.log(result ? "It is a palindrome." : "It is not a palindrome.");
      break;
    }
    case "6": {
      const base = Number(await ask("Enter the base: "));
      const exponent = Number(await ask("Enter the exponent (integer): "));
      const result = power(base, exponent);
      console.log(`${base}^${exponent} = ${result}`);
      break;
    }
    case "0":
      return false;
    default:
      console.log("Invalid option. Choose between 0 and 6.");
  }

  return true;
}

async function main() {
  console.log("Welcome to the JavaScript exercises runner.");

  let keepRunning = true;
  while (keepRunning) {
    try {
      showMenu();
      const choice = await ask("Your choice: ");
      keepRunning = await runOption(choice);
    } catch (error) {
      console.log(`Error: ${error.message}`);
    }
  }

  rl.close();
  console.log("Goodbye.");
}

main();
