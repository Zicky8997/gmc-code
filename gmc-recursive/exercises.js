function isLeapYear(year) {
  if (!Number.isInteger(year)) {
    throw new Error("Year must be an integer.");
  }

  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function getTicketPrice(age) {
  if (!Number.isFinite(age) || age < 0) {
    throw new Error("Age must be a positive number.");
  }

  if (age <= 12) {
    return 10;
  }

  if (age <= 17) {
    return 15;
  }

  return 20;
}

function getClothingAdvice(temperature, isRaining) {
  if (!Number.isFinite(temperature)) {
    throw new Error("Temperature must be a number.");
  }

  const rain = Boolean(isRaining);

  if (temperature < 10) {
    return rain
      ? "Wear a warm coat, a sweater, and a raincoat."
      : "Wear a warm coat and a sweater.";
  }

  if (temperature < 20) {
    return rain
      ? "Wear a light jacket and take an umbrella."
      : "Wear a light jacket.";
  }

  return rain
    ? "Wear light clothes with a thin waterproof jacket."
    : "Light clothes are enough.";
}

function fibonacci(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error("n must be an integer greater than or equal to 0.");
  }

  if (n === 0) {
    return 0;
  }

  if (n === 1) {
    return 1;
  }

  return fibonacci(n - 1) + fibonacci(n - 2);
}

function isPalindromeRecursive(input) {
  const normalized = String(input)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

  function check(str, left, right) {
    if (left >= right) {
      return true;
    }

    if (str[left] !== str[right]) {
      return false;
    }

    return check(str, left + 1, right - 1);
  }

  return check(normalized, 0, normalized.length - 1);
}

function power(base, exponent) {
  if (!Number.isFinite(base) || !Number.isInteger(exponent)) {
    throw new Error("Base must be a number and exponent must be an integer.");
  }

  if (exponent === 0) {
    return 1;
  }

  if (exponent < 0) {
    return 1 / power(base, -exponent);
  }

  return base * power(base, exponent - 1);
}

module.exports = {
  isLeapYear,
  getTicketPrice,
  getClothingAdvice,
  fibonacci,
  isPalindromeRecursive,
  power,
};
