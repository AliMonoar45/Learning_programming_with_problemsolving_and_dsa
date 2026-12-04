# JavaScript Arrays: Complete Study & Reference Notes

A detailed reference covering JavaScript arrays, static constructor functions, mutating vs. non-mutating methods, higher-order array functions, iterators, ES6+ syntax, and common pitfalls.

---

## Table of Contents

1. [Array Basics & Creation](#1-array-basics--creation)
2. [Static `Array` Functions](#2-static-array-functions)
3. [Mutating Methods (Modify Original Array)](#3-mutating-methods-modify-original-array)
4. [Non-Mutating Methods (Return New Values/Arrays)](#4-non-mutating-methods-return-new-valuesarrays)
5. [Modern ES2023 Immutable Methods](#5-modern-es2023-immutable-methods)
6. [Higher-Order Iterative Methods](#6-higher-order-iterative-methods)
7. [Array Iterators & Looping](#7-array-iterators--looping)
8. [ES6+ Destructuring, Spread & Rest](#8-es6-destructuring-spread--rest)
9. [Multidimensional Arrays & Arrays of Objects](#9-multidimensional-arrays--arrays-of-objects)
10. [Quick Reference Cheat Sheet](#10-quick-reference-cheat-sheet)
11. [Common Pitfalls & Review Gotchas](#11-common-pitfalls--review-gotchas)

---

## 1. Array Basics & Creation

An **Array** in JavaScript is an ordered, zero-indexed collection of values. Unlike in C/C++ or Java, JS arrays are **dynamic** (they grow and shrink automatically) and **heterogeneous** (they can hold mixed data types: numbers, strings, booleans, objects, functions, and even other arrays).

> **Note:** Under the hood, a JavaScript array is a specialized `Object` with numeric keys and a special `.length` property.

### Creating Arrays

```js
// 1. Array literal (Recommended)
const fruits = ["apple", "banana", "mango"];
const mixed = ["Hero", 5, true, { name: "John" }, ["a", "b"]];

// 2. Empty array
const empty = [];

// 3. Array constructor (⚠️ Be careful with a single numeric argument!)
const fixedEmptySlots = new Array(3); // [ <3 empty items> ] -> length is 3!
const items = new Array("a", "b");    // ["a", "b"]

// 4. Static helpers (Covered in detail in Section 2)
const fromStr = Array.from("JS");     // ["J", "S"]
const ofNum = Array.of(3);            // [3]
```

### Accessing, Updating, and `.length`

```js
const colors = ["red", "green", "blue"];

console.log(colors[0]);             // "red"
console.log(colors[colors.length - 1]); // "blue" (last element)
console.log(colors.at(-1));         // "blue" (modern ES2022 negative indexing)
console.log(colors.at(-2));         // "green"
console.log(colors[10]);            // undefined (out of bounds)

// Updating an element (even when declared with `const`, contents are mutable)
colors[1] = "yellow";
console.log(colors);                // ["red", "yellow", "blue"]

// Type checking
console.log(typeof colors);         // "object"
console.log(Array.isArray(colors)); // true
```

### Modifying `.length` & Sparse Arrays

```js
const nums = [10, 20, 30, 40, 50];

// Truncating an array
nums.length = 3;
console.log(nums); // [10, 20, 30]

// Extending creates empty slots (a "sparse" array)
nums.length = 5;
console.log(nums); // [10, 20, 30, <2 empty items>]
console.log(nums[3]); // undefined
```

### Shallow Copy vs. Deep Copy

Arrays are **reference types**. Assigning `const b = a` does **not** copy the array; both variables point to the same array in memory.

```js
const original = [1, 2, { score: 10 }];

// Shallow copies (nested objects are still shared by reference!)
const copy1 = [...original];
const copy2 = original.slice();
const copy3 = Array.from(original);

// Deep copy (completely independent, supported in modern browsers & Node 17+)
const deepCopy = structuredClone(original);
deepCopy[2].score = 99;
console.log(original[2].score); // 10 (unchanged)
```

---

## 2. Static `Array` Functions

These are called directly on the `Array` constructor itself, not on an array instance.

### `Array.isArray(value)`
Reliably checks whether a value is an array (since `typeof []` returns `"object"`).

```js
console.log(Array.isArray([1, 2, 3])); // true
console.log(Array.isArray("hello"));   // false
console.log(Array.isArray({}));        // false
```

### `Array.of(...elements)`
Creates a new array from any number of arguments, avoiding the single-number pitfall of `new Array(n)`.

```js
console.log(Array.of(5));       // [5]
console.log(Array.of(1, 2, 3)); // [1, 2, 3]
```

### `Array.from(iterableOrArrayLike, mapFn?, thisArg?)`
Converts an **iterable** (`String`, `Set`, `Map`, `NodeList`) or **array-like object** (`{ length: n }`) into a real array. Accepts an optional mapping function as the second argument.

```js
// From a string
console.log(Array.from("hello")); // ["h", "e", "l", "l", "o"]

// Deduplicating an array using Set + Array.from
const unique = Array.from(new Set([1, 2, 2, 3, 3]));
console.log(unique); // [1, 2, 3]

// Generating sequences (e.g., 1 to 5)
const oneToFive = Array.from({ length: 5 }, (_, index) => index + 1);
console.log(oneToFive); // [1, 2, 3, 4, 5]
```

### `Array.fromAsync(asyncIterable, mapFn?)` *(ES2024)*
Like `Array.from()`, but awaits async iterables or an array of promises, returning a `Promise` that resolves to the array.

```js
const asyncNums = await Array.fromAsync([Promise.resolve(1), Promise.resolve(2)]);
console.log(asyncNums); // [1, 2]
```

---

## 3. Mutating Methods (Modify Original Array)

These methods change the original array **in place**.

### Adding & Removing at the Ends

| Method | Action | Return Value | Time Complexity |
| :--- | :--- | :--- | :--- |
| `push(...items)` | Adds to **end** | New `length` | $O(1)$ amortized |
| `pop()` | Removes from **end** | Removed element (or `undefined`) | $O(1)$ |
| `unshift(...items)` | Adds to **start** | New `length` | $O(n)$ (shifts all indices) |
| `shift()` | Removes from **start** | Removed element (or `undefined`) | $O(n)$ (shifts all indices) |

```js
const stack = ["a", "b"];

console.log(stack.push("c", "d")); // 4  -> stack: ["a", "b", "c", "d"]
console.log(stack.pop());          // "d" -> stack: ["a", "b", "c"]
console.log(stack.unshift("z"));   // 4  -> stack: ["z", "a", "b", "c"]
console.log(stack.shift());        // "z" -> stack: ["a", "b", "c"]
```

### `splice(start, deleteCount?, ...itemsToAdd)`
Swiss-army knife to **remove**, **replace**, or **insert** elements at any index. Returns an array of the **deleted elements**.

```js
const months = ["Jan", "March", "April", "June"];

// Insert at index 1 (delete 0 items)
months.splice(1, 0, "Feb");
console.log(months); // ["Jan", "Feb", "March", "April", "June"]

// Replace 1 element at index 4
const removed = months.splice(4, 1, "May");
console.log(removed); // ["June"]
console.log(months);  // ["Jan", "Feb", "March", "April", "May"]

// Remove 2 elements starting from index 2
months.splice(2, 2);
console.log(months); // ["Jan", "Feb", "May"]
```

### `sort(compareFn?)`
Sorts elements **in place** and returns a reference to the same array.

> ⚠️ **Gotcha:** Without a `compareFn`, `sort()` converts elements to **strings** and sorts them by UTF-16 code units! Always pass a compare function for numbers.

```js
const nums = [10, 2, 100, 25];

// WRONG for numbers:
console.log([...nums].sort()); // [10, 100, 2, 25]

// Ascending numeric sort: (a, b) => a - b
nums.sort((a, b) => a - b);
console.log(nums); // [2, 10, 25, 100]

// Descending numeric sort: (a, b) => b - a
nums.sort((a, b) => b - a);
console.log(nums); // [100, 25, 10, 2]

// Locale-aware string sort
const names = ["charlie", "Alice", "bob"];
names.sort((a, b) => a.localeCompare(b));
console.log(names); // ["Alice", "bob", "charlie"]
```

**How `compareFn(a, b)` works:**
- Return `< 0`: `a` comes before `b`
- Return `> 0`: `b` comes before `a`
- Return `0`: keep original relative order (ES2019+ guarantees stable sort)

### `reverse()`
Reverses the array **in place** and returns the same array reference.

```js
const letters = ["a", "b", "c"];
letters.reverse();
console.log(letters); // ["c", "b", "a"]
```

### `fill(value, start = 0, end = arr.length)`
Fills elements from `start` up to (not including) `end` with a static value.

```js
const zeros = new Array(4).fill(0);
console.log(zeros); // [0, 0, 0, 0]

const arr = [1, 2, 3, 4, 5];
arr.fill(9, 1, 4);
console.log(arr); // [1, 9, 9, 9, 5]
```

> ⚠️ **Gotcha:** If you pass an object to `.fill({})`, every slot receives a reference to the **exact same object**. Use `Array.from({ length: n }, () => ({}))` instead.

### `copyWithin(target, start, end = arr.length)`
Shallow-copies part of an array to another location in the **same** array without changing its length.

```js
const data = ["a", "b", "c", "d", "e"];
data.copyWithin(0, 3); // Copy from index 3..end into index 0
console.log(data);     // ["d", "e", "c", "d", "e"]
```

---

## 4. Non-Mutating Methods (Return New Values/Arrays)

These methods leave the original array untouched.

### Extracting, Joining & Flattening

#### `slice(start = 0, end = arr.length)`
Returns a shallow copy of a portion from `start` up to (not including) `end`. Supports negative indices.

```js
const animals = ["ant", "bison", "camel", "duck", "elephant"];

console.log(animals.slice(2));     // ["camel", "duck", "elephant"]
console.log(animals.slice(1, 4));  // ["bison", "camel", "duck"]
console.log(animals.slice(-2));    // ["duck", "elephant"]
console.log(animals);              // Original unchanged
```

#### `concat(...values)`
Merges two or more arrays/values into a new array.

```js
const a = [1, 2];
const b = [3, 4];
const merged = a.concat(b, 5);
console.log(merged); // [1, 2, 3, 4, 5]
```

#### `join(separator = ",")`
Joins all elements into a single string.

```js
const words = ["Hello", "World"];
console.log(words.join(" "));  // "Hello World"
console.log(words.join("-"));  // "Hello-World"
console.log([1, null, 3].join("-")); // "1--3" (null/undefined become "")
```

#### `flat(depth = 1)`
Flattens nested arrays up to the specified depth (`Infinity` flattens completely). Also removes empty slots from sparse arrays.

```js
const nested = [1, [2, 3], [4, [5, 6]]];
console.log(nested.flat());         // [1, 2, 3, 4, [5, 6]]
console.log(nested.flat(Infinity)); // [1, 2, 3, 4, 5, 6]
```

#### `flatMap(callbackFn)`
Maps each element and then flattens the result by **1 level**. Faster and cleaner than `.map(...).flat()`.

```js
const sentences = ["hello world", "js arrays"];
const words = sentences.flatMap((s) => s.split(" "));
console.log(words); // ["hello", "world", "js", "arrays"]
```

### Searching & Condition Checking

| Method | Returns | Checks By | Short-Circuits? |
| :--- | :--- | :--- | :--- |
| `indexOf(val, from?)` | First index or `-1` | Strict equality (`===`) | Yes |
| `lastIndexOf(val, from?)` | Last index or `-1` | Strict equality (`===`) | Yes |
| `includes(val, from?)` | `true` / `false` | `SameValueZero` (handles `NaN`!) | Yes |
| `find(fn)` | First matching **element** or `undefined` | Callback predicate | Yes |
| `findIndex(fn)` | First matching **index** or `-1` | Callback predicate | Yes |
| `findLast(fn)` *(ES2023)* | Last matching **element** or `undefined` | Callback predicate | Yes |
| `findLastIndex(fn)` *(ES2023)* | Last matching **index** or `-1` | Callback predicate | Yes |
| `some(fn)` | `true` if **at least one** passes | Callback predicate | Yes |
| `every(fn)` | `true` if **all** pass | Callback predicate | Yes |

```js
const nums = [10, 20, 30, 20, NaN];

console.log(nums.indexOf(20));     // 1
console.log(nums.lastIndexOf(20)); // 3
console.log(nums.includes(NaN));   // true (indexOf(NaN) returns -1!)

const users = [
  { id: 1, active: false },
  { id: 2, active: true },
  { id: 3, active: true },
];

console.log(users.find((u) => u.active));          // { id: 2, active: true }
console.log(users.findLast((u) => u.active));      // { id: 3, active: true }
console.log(users.findIndex((u) => u.id === 2));   // 1
console.log(users.some((u) => u.active));          // true
console.log(users.every((u) => u.active));         // false
```

---

## 5. Modern ES2023 Immutable Methods

Traditionally, `sort()`, `reverse()`, `splice()`, and bracket assignment `arr[i] = val` mutated the original array. ES2023 introduced **copying (non-mutating)** counterparts—ideal for React/Redux state updates and functional code.

| Mutating Method | Non-Mutating ES2023 Equivalent |
| :--- | :--- |
| `arr.sort(fn)` | `arr.toSorted(fn)` |
| `arr.reverse()` | `arr.toReversed()` |
| `arr.splice(start, count, ...items)` | `arr.toSpliced(start, count, ...items)` |
| `arr[index] = value` | `arr.with(index, value)` (also supports negative indices!) |

```js
const original = [3, 1, 4, 2];

const sorted = original.toSorted((a, b) => a - b); // [1, 2, 3, 4]
const reversed = original.toReversed();            // [2, 4, 1, 3]
const spliced = original.toSpliced(1, 2, 99);      // [3, 99, 2]
const replaced = original.with(-1, 100);           // [3, 1, 4, 100]

console.log(original); // [3, 1, 4, 2] -> completely untouched!
```

---

## 6. Higher-Order Iterative Methods

Higher-order methods accept a callback function and run it on elements of the array.
The standard callback signature for `forEach`, `map`, `filter`, `find`, `some`, and `every` is:

```js
(element, index, array) => { ... }
```

### `forEach(callbackFn)`
Executes a function once per element for side effects (like logging or DOM updates).
- Always returns `undefined`.
- **Cannot** be stopped early with `break` or `continue` (use `for...of` if you need early exit).

```js
const items = ["pen", "book", "bag"];
items.forEach((item, idx) => {
  console.log(`${idx + 1}: ${item}`);
});
```

### `map(callbackFn)`
Transforms each element and returns a **new array of the same length**.

```js
const prices = [100, 200, 300];
const withTax = prices.map((price) => price * 1.15);
console.log(withTax); // [115, 230, 345]
```

### `filter(callbackFn)`
Returns a **new array** containing only elements for which `callbackFn` returns truthy.

```js
const scores = [45, 82, 91, 60, 33];
const passing = scores.filter((score) => score >= 60);
console.log(passing); // [82, 91, 60]
```

### `reduce(callbackFn, initialValue?)` & `reduceRight(...)`
Reduces an array down to a **single accumulated value** (number, string, object, or another array).
Callback signature: `(accumulator, currentValue, index, array) => nextAccumulator`.

> 💡 **Best Practice:** Always provide an `initialValue`! Without it, `reduce` uses `arr[0]` as the initial accumulator and throws a `TypeError` on an empty array.

```js
// 1. Sum of numbers
const nums = [10, 20, 30];
const total = nums.reduce((acc, curr) => acc + curr, 0);
console.log(total); // 60

// 2. Frequency counter (returning an object)
const votes = ["yes", "no", "yes", "yes", "no"];
const tally = votes.reduce((acc, vote) => {
  acc[vote] = (acc[vote] || 0) + 1;
  return acc;
}, {});
console.log(tally); // { yes: 3, no: 2 }

// 3. Grouping objects by a property
const people = [
  { name: "Alice", role: "dev" },
  { name: "Bob", role: "design" },
  { name: "Cara", role: "dev" },
];
const byRole = people.reduce((acc, person) => {
  (acc[person.role] ??= []).push(person);
  return acc;
}, {});
console.log(byRole);
// { dev: [{ name: "Alice", ... }, { name: "Cara", ... }], design: [{ name: "Bob", ... }] }
```

*(Note: ES2024 also added `Object.groupBy(people, (p) => p.role)` and `Map.groupBy(...)` for grouping!)*

`reduceRight()` works identically to `reduce()`, but processes elements from **right to left** (last index down to `0`).

### Method Chaining
Because `filter()`, `map()`, `toSorted()`, etc. return new arrays, you can chain them cleanly:

```js
const cart = [
  { name: "Laptop", price: 1000, inStock: true },
  { name: "Mouse", price: 25, inStock: false },
  { name: "Monitor", price: 300, inStock: true },
];

const inStockTotal = cart
  .filter((item) => item.inStock)
  .map((item) => item.price * 0.9) // 10% discount
  .reduce((sum, price) => sum + price, 0);

console.log(inStockTotal); // 1170
```

---

## 7. Array Iterators & Looping

### The Iteration Protocol (`[Symbol.iterator]()`)
Arrays implement JavaScript's **Iterable protocol**. Calling `arr[Symbol.iterator]()` returns an **Iterator object** with a `.next()` method returning `{ value, done }`.

```js
const arr = ["x", "y"];
const iterator = arr[Symbol.iterator]();

console.log(iterator.next()); // { value: "x", done: false }
console.log(iterator.next()); // { value: "y", done: false }
console.log(iterator.next()); // { value: undefined, done: true }
```

### Built-In Iterator Methods: `keys()`, `values()`, `entries()`
Each returns an **Array Iterator** (both an iterable and an iterator — consumed once).

```js
const langs = ["JS", "Python", "Go"];

console.log([...langs.keys()]);    // [0, 1, 2]
console.log([...langs.values()]);  // ["JS", "Python", "Go"]
console.log([...langs.entries()]); // [[0, "JS"], [1, "Python"], [2, "Go"]]

// Using entries() with for...of and destructuring:
for (const [index, lang] of langs.entries()) {
  console.log(`Index ${index} -> ${lang}`);
}
```

### Comparing Array Loops

#### 1. `for...of` (Recommended for iterating values)
Works with `break`, `continue`, and `return`, and handles `async/await` properly inside loops.

```js
const nums = [1, 2, 3, 4, 5];
for (const n of nums) {
  if (n === 3) continue;
  if (n === 5) break;
  console.log(n); // 1, 2, 4
}
```

#### 2. Classic `for` loop (Best when you need index arithmetic, reverse stepping, or maximum speed)
```js
for (let i = nums.length - 1; i >= 0; i--) {
  console.log(nums[i]); // 5, 4, 3, 2, 1
}
```

#### 3. ⚠️ Avoid `for...in` on Arrays!
`for...in` iterates over **all enumerable string keys** (including custom properties added to the array or its prototype), in an order not guaranteed for array-specific operations, and gives indices as **strings** (`"0"`, `"1"`), not numbers.

```js
const a = [10, 20];
a.customProp = "oops";

for (const key in a) {
  console.log(key, typeof key); // "0" string, "1" string, "customProp" string!
}
```

---

## 8. ES6+ Destructuring, Spread & Rest

### Array Destructuring
Unpack values by position into variables:

```js
const coords = [10, 20, 30];
const [x, y, z] = coords;          // x=10, y=20, z=30

// Skipping elements & default values
const [first, , third, fourth = 40] = coords; // first=10, third=30, fourth=40

// Swapping two variables without a temp variable
let a = 1, b = 2;
[a, b] = [b, a]; // a=2, b=1

// Rest pattern in destructuring (must be last)
const [head, ...tail] = [1, 2, 3, 4]; // head=1, tail=[2, 3, 4]
```

### Spread Operator (`...`)
Expands an iterable into individual elements:

```js
const part1 = [1, 2];
const part2 = [3, 4];

const combined = [0, ...part1, ...part2, 5]; // [0, 1, 2, 3, 4, 5]
console.log(Math.max(...combined));          // 5
```

### Rest Parameter (`...args`)
Collects remaining function arguments into a true `Array` (unlike the legacy `arguments` object):

```js
function sumAll(label, ...numbers) {
  const total = numbers.reduce((a, b) => a + b, 0);
  return `${label}: ${total}`;
}
console.log(sumAll("Total", 5, 10, 15)); // "Total: 30"
```

---

## 9. Multidimensional Arrays & Arrays of Objects

### 2D Arrays (Matrices)

```js
const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

console.log(matrix[1][2]); // 6 (row 1, col 2)

// Iterating a 2D array
for (let r = 0; r < matrix.length; r++) {
  for (let c = 0; c < matrix[r].length; c++) {
    console.log(`(${r},${c}) = ${matrix[r][c]}`);
  }
}
```

### Real-World Pattern: Arrays of Objects

```js
const students = [
  { id: 1, name: "Rahim", gpa: 3.8 },
  { id: 2, name: "Karim", gpa: 3.2 },
  { id: 3, name: "Nadia", gpa: 3.9 },
];

// Find by ID
const nadia = students.find((s) => s.id === 3);

// Sort by GPA descending without mutating original
const ranked = students.toSorted((a, b) => b.gpa - a.gpa);

// Extract names of honor students (gpa >= 3.5)
const honorNames = students
  .filter((s) => s.gpa >= 3.5)
  .map((s) => s.name);

console.log(honorNames); // ["Rahim", "Nadia"]
```

---

## 10. Quick Reference Cheat Sheet

| Category | Method / Function | Mutates? | Returns |
| :--- | :--- | :--- | :--- |
| **Static** | `Array.isArray(x)` | — | `boolean` |
| **Static** | `Array.from(iter, fn?)` | — | New `Array` |
| **Static** | `Array.of(...args)` | — | New `Array` |
| **End/Start** | `push()` / `unshift()` | Yes | New `length` |
| **End/Start** | `pop()` / `shift()` | Yes | Removed item |
| **Edit/Order** | `splice()` | Yes | Array of removed items |
| **Edit/Order** | `sort()` / `reverse()` | Yes | Same `Array` reference |
| **Edit/Order** | `fill()` / `copyWithin()` | Yes | Same `Array` reference |
| **Immutable** | `toSorted()` / `toReversed()` / `toSpliced()` / `with()` | No | New `Array` |
| **Extract** | `slice()` / `concat()` / `flat()` / `flatMap()` | No | New `Array` |
| **String** | `join(sep)` | No | `string` |
| **Search** | `indexOf()` / `lastIndexOf()` / `findIndex()` / `findLastIndex()` | No | `number` (`-1` if missing) |
| **Search** | `includes()` / `some()` / `every()` | No | `boolean` |
| **Search** | `find()` / `findLast()` | No | Element or `undefined` |
| **Transform** | `map()` / `filter()` | No | New `Array` |
| **Reduce** | `reduce()` / `reduceRight()` | No | Accumulated value |
| **Side-effect** | `forEach()` | No | `undefined` |
| **Iterators** | `keys()` / `values()` / `entries()` | No | `Array Iterator` |

---

## 11. Common Pitfalls & Review Gotchas

1. **Comparing two arrays with `===`:**
   `[1, 2] === [1, 2]` is **`false`** because objects/arrays are compared by memory reference, not by content.
2. **Numeric sorting without a comparator:**
   `[1, 2, 10].sort()` gives `[1, 10, 2]`. Always write `.sort((a, b) => a - b)` or `.toSorted((a, b) => a - b)`.
3. **Using `delete arr[i]`:**
   `delete arr[1]` leaves an `<1 empty item>` hole and does **not** update `.length`. Use `arr.splice(i, 1)` or `arr.toSpliced(i, 1)`.
4. **Expecting `map()` to filter, or `forEach()` to return an array:**
   `forEach()` returns `undefined`. `map()` always keeps the exact same length (returning `undefined` for elements where you don't return a value).
5. **Accidentally mutating state with `sort()` or `reverse()`:**
   Remember to clone first (`[...arr].sort(...)`) or use the ES2023 immutable methods (`arr.toSorted(...)`, `arr.toReversed()`).
6. **`Array.prototype.reduce()` on empty arrays without an initial value:**
   `[].reduce((a, b) => a + b)` throws `TypeError: Reduce of empty array with no initial value`. Always pass an initial value!
7. **Checking `NaN` membership:**
   `[NaN].indexOf(NaN)` returns `-1` (uses `===`), whereas `[NaN].includes(NaN)` returns `true`.
