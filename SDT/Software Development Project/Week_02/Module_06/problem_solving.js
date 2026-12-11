// ============================================================================
// Module 06 - JavaScript ES6 & Array Problem Solving
// ============================================================================

// ----------------------------------------------------------------------------
// Problem 1: Separate Even and Odd Numbers
// Given an array of numbers, return two arrays: one with even numbers and one with odd numbers.
// ----------------------------------------------------------------------------
const numbers = [12, 7, 25, 8, 19, 34, 41, 2];

const evenNumbers = numbers.filter((num) => num % 2 === 0);
const oddNumbers = numbers.filter((num) => num % 2 !== 0);

console.log("Problem 1 - Even numbers :>>", evenNumbers);
console.log("Problem 1 - Odd numbers  :>>", oddNumbers);

// ----------------------------------------------------------------------------
// Problem 2: Find the Largest Number in an Array
// Write a function that returns the largest number from a non-empty array.
// ----------------------------------------------------------------------------
function findMax(arr) {
  if (arr.length === 0) return null;

  let max = arr[0];
  for (const num of arr) {
    if (num > max) {
      max = num;
    }
  }
  return max;
}

console.log("Problem 2 - Max number   :>>", findMax(numbers));

// ----------------------------------------------------------------------------
// Problem 3: Find the Longest Name
// Given an array of friend names, find and return the longest name.
// ----------------------------------------------------------------------------
const friends = ["korim", "rohim", "jabbar", "abdulrahman", "salam"];

function findLongestName(names) {
  if (names.length === 0) return "";

  let longest = names[0];
  for (const name of names) {
    if (name.length > longest.length) {
      longest = name;
    }
  }
  return longest;
}

console.log("Problem 3 - Longest name :>>", findLongestName(friends));

// ----------------------------------------------------------------------------
// Problem 4: Remove Duplicate Values from an Array
// Given an array with repeated numbers, return a new array of unique values.
// ----------------------------------------------------------------------------
const duplicateNums = [1, 2, 3, 3, 4, 4, 5, 6, 7, 8, 9, 10, 2, 5];

// Set stores only unique values; spread (...) converts it back to an array
const uniqueNums = [...new Set(duplicateNums)];

console.log("Problem 4 - Unique nums  :>>", uniqueNums);

// ----------------------------------------------------------------------------
// Problem 5: Product Lookup, Budget Filter & Price Mapping
// Given an array of products:
//   a) Find the product with id === 3
//   b) Filter all products costing 30000 or less
//   c) Create a formatted summary string for each budget product
// ----------------------------------------------------------------------------
const products = [
  { id: 1, name: "Samsung A54", price: 38000, brand: "samsung" },
  { id: 2, name: "Redmi Note 13", price: 22000, brand: "redmi" },
  { id: 3, name: "iPhone 15", price: 95000, brand: "apple" },
  { id: 4, name: "Pixel 7a", price: 45000, brand: "google" },
  { id: 5, name: "Redmi 13C", price: 15000, brand: "redmi" },
];

const targetProduct = products.find((product) => product.id === 3);
const budgetProducts = products.filter((product) => product.price <= 30000);
const budgetLabels = budgetProducts.map(
  ({ name, price }) => `${name} (${price} BDT)`
);

console.log("Problem 5a - Found id 3  :>>", targetProduct);
console.log("Problem 5b - Budget      :>>", budgetProducts);
console.log("Problem 5c - Labels      :>>", budgetLabels);
