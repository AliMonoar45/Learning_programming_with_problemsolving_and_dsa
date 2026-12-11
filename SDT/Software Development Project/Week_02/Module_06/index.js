// Template literals: embed variables inside backticks
const cname = "Bangladesh";
const country = `My country name is ${cname}`;
console.log(country);

// Spread operator: expand array elements into individual arguments
let num1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log(...num1);
console.log(num1);

// Object destructuring: extract properties into variables
const persion = {
  name: "test",
  age: 19,
  friends: ["korim", "rohim", "jabbar"],
};

const { name, age, friends } = persion;

console.log("name :>> ", name);
console.log("age :>> ", age);
console.log("friends :>> ", friends);

// Sample array of phone objects (plain integer IDs avoid strict-mode octal errors)
const phone = [
  { id: 1, model: "samsung", price: 25000 },
  { id: 2, model: "redmi", price: 18000 },
  { id: 3, model: "iphone", price: 95000 },
  { id: 4, model: "pixel", price: 60000 },
  { id: 5, model: "samsung", price: 32000 },
  { id: 6, model: "redmi", price: 22000 },
];

// find() returns the first matching object, or undefined if none match
const foundPhone = phone.find((item) => item.id === 2);
console.log("foundPhone :>> ", foundPhone);

// filter() always returns an array of all matching objects (or [] if none match)
const samsungPhones = phone.filter((item) => item.model === "samsung");
console.log("samsungPhones :>> ", samsungPhones);

const budgetPhones = phone.filter((item) => item.price <= 30000);
console.log("budgetPhones :>> ", budgetPhones);

// map() transforms each element and returns a new array of the same length
const phoneModels = phone.map((item) => item.model);
console.log("phoneModels :>> ", phoneModels);

const discountedPhones = phone.map((item) => ({
  ...item,
  price: item.price * 0.9,
}));
console.log("discountedPhones :>> ", discountedPhones);
