
## 1. What is JavaScript?


**JavaScript is a high-level, dynamically typed programming language used to make websites interactive and dynamic and to build applications**


HTML defines the structure of a webpage
CSS controls its appearance
JavaScript adds behavior and logic.

### What can JavaScript do?
- Respond to button clicks and keyboard input
- Validate forms
- Update webpage content without reloading the page
- Create animations and interactive interfaces
- Fetch data from APIs
- Build backend applications using Node.js
- Build web, mobile, and desktop applications with JavaScript-based tools

### Where does JavaScript run?
- **Browser:** Browsers contain a JavaScript engine that executes JS code.
- **Node.js:** A runtime that lets JavaScript execute outside the browser, such as on a server or in a terminal.

---

## 2. Setting Up the Environment

### Install Visual Studio Code
1. Download VS Code from [https://code.visualstudio.com/](https://code.visualstudio.com/).
2. Install and open it.
3. Create a folder for your JavaScript practice.
4. Open that folder in VS Code.
5. Create a file named `index.js`.

VS Code is a code editor. It helps you write and organize code, but it does not itself execute JavaScript.

### Install Node.js
1. Download Node.js from [https://nodejs.org/](https://nodejs.org/).
2. Install the recommended LTS version.
3. Open the VS Code terminal: **Terminal → New Terminal**.
4. Check that Node.js and npm are installed:

```bash
node --version
npm --version
```

Node.js executes JavaScript files. npm is the package manager installed with Node.js.

### Run a JavaScript file

Write this in `index.js`:

```js
console.log("Hello, JavaScript!");
```

Run it in the terminal:

```bash
node index.js
```

Expected output:

```text
Hello, JavaScript!
```

---

## 3. Variables

A **variable** is a named place to refer to a value in a program.

### Declaring variables with `let`

```js
let age = 21;
let studentName = "Rahul";

console.log(age);
console.log(studentName);
```

A variable declared using `let` can be reassigned:

```js
let score = 10;
score = 25;

console.log(score); // 25
```

You can also declare a variable first and assign a value later:

```js
let city;
city = "Pune";

console.log(city);
```

### Variable naming rules
- Names can contain letters, digits, `_` and `$`.
- A name cannot begin with a digit.
- Names are case-sensitive: `age`, `Age`, and `AGE` are different.
- Reserved keywords cannot be used as variable names.
- Use meaningful names such as `studentName` or `totalPrice`.
- JavaScript commonly uses **camelCase** for variable names.

Valid examples:

```js
let firstName = "Aman";
let userAge = 20;
let total_price = 500;
let $amount = 100;
```

Invalid examples:

```js
// let 2name = "Aman"; // Starts with a digit
// let user-age = 20;  // Hyphen is not allowed in a variable name
// let let = 10;       // Reserved keyword
```

### `let` vs. reassignment

```js
let count = 1;
count = 2; // Allowed
```

`let` allows reassignment. It does not mean the variable is permanently fixed to its first value.

---

## 4. JavaScript Data Types

A **data type** describes the kind of value a piece of data represents.

JavaScript is dynamically typed, so a variable can hold values of different types at different times:

```js
let value = 10;
value = "Hello";
value = true;
```

The type belongs to the current value, not permanently to the variable.

### Primitive data types

JavaScript has **7 primitive data types**:

| Primitive type | Description                                     | Example                 |
| -------------- | ----------------------------------------------- | ----------------------- |
| `string`       | Text                                            | `"Hello"`               |
| `number`       | Integers and decimal numbers                    | `10`, `3.14`, `-5`      |
| `bigint`       | Integers larger than the safe range of `number` | `12345678901234567890n` |
| `boolean`      | Logical value: true or false                    | `true`, `false`         |
| `undefined`    | A value that has not been assigned              | `let x;`                |
| `null`         | Intentional absence of a value                  | `let user = null;`      |
| `symbol`       | Unique identifiers                              | `Symbol("id")`          |

**Important:** `null` is a primitive type, even though `typeof null` returns `"object"`. This is a historical JavaScript quirk.

### 4.1 Number

The `number` type represents integers and floating-point numbers.

```js
let age = 21;
let price = 99.50;
let temperature = -4;

console.log(typeof age); // "number"
```

JavaScript's `number` type also includes special values such as `NaN`, `Infinity`, and `-Infinity`.

### 4.2 String

A string represents text. It can be written using single quotes, double quotes, or backticks.

```js
let firstName = 'Rahul';
let city = "Pune";
let message = `Welcome`;

console.log(typeof firstName); // "string"
```

Backticks also support template literals:

```js
let name = "Aman";
let age = 20;

console.log(`My name is ${name} and I am ${age} years old.`);
```

### 4.3 Boolean

A boolean has only two possible values: `true` or `false`.

```js
let isLoggedIn = true;
let hasPaid = false;

console.log(typeof isLoggedIn); // "boolean"
```

Booleans are commonly used in conditions and decision-making.

### 4.4 Undefined

A variable declared with `let` but not assigned a value contains `undefined`.

```js
let result;

console.log(result);        // undefined
console.log(typeof result); // "undefined"
```

`undefined` often means that a value has not been provided or initialized.

### 4.5 Null

`null` is used to represent an intentional absence of a value.

```js
let selectedUser = null;

console.log(selectedUser);        // null
console.log(typeof selectedUser); // "object" (historical quirk)
```

### 4.6 BigInt

`bigint` is used for integers that are too large to be represented safely by the `number` type.

```js
let largeNumber = 12345678901234567890n;

console.log(typeof largeNumber); // "bigint"
```

The `n` at the end marks a BigInt literal.

### 4.7 Symbol

A `symbol` creates a unique primitive value, often used as a unique object key.

```js
let id1 = Symbol("id");
let id2 = Symbol("id");

console.log(id1 === id2); // false
console.log(typeof id1); // "symbol"
```

Even when their descriptions are the same, two symbols created separately are unique.

### Checking a value's type with `typeof`

```js
console.log(typeof 25);          // "number"
console.log(typeof "Hello");     // "string"
console.log(typeof true);        // "boolean"
console.log(typeof undefined);   // "undefined"
console.log(typeof 10n);         // "bigint"
console.log(typeof Symbol());    // "symbol"
console.log(typeof null);        // "object" (historical quirk)
```

---

## 5. `console.log()`

`console.log()` displays values in the console. It is commonly used to inspect values and debug programs.

```js
let name = "Rahul";
let age = 21;

console.log(name);
console.log(age);
console.log("Student:", name, "Age:", age);
console.log(10 + 20);
```

Output:

```text
Rahul
21
Student: Rahul Age: 21
30
```

You can print multiple values in one call:

```js
console.log("Name:", "Aman", "Score:", 95);
```

---

## 6. Comments

Comments are notes written in code. JavaScript ignores them during execution.

### Single-line comment

```js
// This is a single-line comment
let age = 20;
```

### Multi-line comment

```js
/*
This is a multi-line comment.
It can span multiple lines.
*/
let score = 100;
```

Use comments to explain code when the purpose is not obvious. Avoid comments that merely repeat what the code already says.

---

## 7. Basic Arithmetic Operators

Arithmetic operators perform mathematical calculations.

| Operator | Meaning            | Example  | Result |
| -------- | ------------------ | -------- | ------ |
| `+`      | Addition           | `10 + 5` | `15`   |
| `-`      | Subtraction        | `10 - 5` | `5`    |
| `*`      | Multiplication     | `10 * 5` | `50`   |
| `/`      | Division           | `10 / 5` | `2`    |
| `%`      | Remainder (modulo) | `10 % 3` | `1`    |

### Examples

```js
let a = 15;
let b = 4;

console.log(a + b); // 19
console.log(a - b); // 11
console.log(a * b); // 60
console.log(a / b); // 3.75
console.log(a % b); // 3
```

### Understanding `%` (remainder)

The `%` operator returns the remainder after division.

```js
console.log(10 % 3); // 1
console.log(12 % 5); // 2
console.log(20 % 4); // 0
```

It is often used to check whether a number is even or odd:

```js
let number = 8;

console.log(number % 2); // 0
```

- If `number % 2` is `0`, the number is even.
- Otherwise, the number is odd.

### Operator precedence

Multiplication and division are evaluated before addition and subtraction. Parentheses can change the order.

```js
console.log(2 + 3 * 4);   // 14
console.log((2 + 3) * 4); // 20
```

### A note about `+`

With numbers, `+` performs addition. If a string is involved, it can perform string concatenation.

```js
console.log(10 + 5);       // 15
console.log("10" + 5);     // "105"
console.log("Hello " + "JS"); // "Hello JS"
```

---

# Practice Questions

## A. Conceptual Questions

1. What is JavaScript, and what role does it play in a webpage?
2. What is the difference between a code editor and a runtime?
3. What is Node.js used for?
4. What is a variable?
5. What does it mean that JavaScript is dynamically typed?
6. List all 7 primitive data types in JavaScript.
7. What is the difference between `undefined` and `null`?
8. What is the difference between `number` and `bigint`?
9. Why do `Symbol("id")` and another `Symbol("id")` not compare equal?
10. What does `typeof` do? What unusual result does it give for `null`?
11. What is the purpose of `console.log()`?
12. What is the difference between a single-line and a multi-line comment?
13. What does the `%` operator return?
14. What is the difference between `10 + 5` and `"10" + 5`?
15. Why are parentheses useful in arithmetic expressions?

## B. Predict the Output

For each snippet, write the output before running it.

### 1
```js
let age = 20;
age = 25;
console.log(age);
```

### 2
```js
let x;
console.log(x);
console.log(typeof x);
```

### 3
```js
console.log(typeof 12);
console.log(typeof "12");
console.log(typeof true);
```

### 4
```js
console.log(10 + 2 * 3);
```

### 5
```js
console.log((10 + 2) * 3);
```

### 6
```js
console.log(17 % 5);
console.log(20 % 4);
```

### 7
```js
console.log("Hello" + " " + "World");
```

### 8
```js
console.log("5" + 2);
console.log(5 + 2);
```

### 9
```js
let a = 10;
let b = 3;

console.log(a / b);
console.log(a % b);
```

### 10
```js
console.log(typeof null);
console.log(typeof 100n);
console.log(typeof Symbol("key"));
```

## C. Coding Practice

1. Create variables for your name, age, city, and whether you are a student. Print each value.
2. Declare a variable `score` with value `50`. Reassign it to `75` and print the final value.
3. Declare one variable for each of the 7 primitive data types. Print each value and its type using `typeof`. (For `null`, also print the result of `typeof`.)
4. Store two numbers in variables and print their sum, difference, product, quotient, and remainder.
5. Store the length and width of a rectangle. Print its area using multiplication.
6. Store the price of an item and quantity purchased. Print the total cost.
7. Store a number and print its remainder when divided by `2`. Use the result to print whether the number is even or odd.
8. Store a total number of minutes. Calculate and print how many whole hours and remaining minutes it represents. Hint: use `/` and `%`, and `Math.floor()` for whole hours.
9. Store a person's first name and last name separately. Combine them into a full name and print it.
10. Create variables for three subject marks. Print the total and the average.
11. Write an expression using `console.log()` that prints `100` using arithmetic operators.
12. Predict and then run this code. Explain why the output changes:
```js
let value = 10;
console.log(value);
value = "ten";
console.log(value);
console.log(typeof value);
```

## D. Challenge Problems

1. A shop sells a notebook for ₹45 and a pen for ₹10. Store their prices and quantities in variables. Print the total bill.
2. Convert `367` minutes into hours and remaining minutes. Print a sentence such as `6 hours and 7 minutes`.
3. Given a three-digit number such as `583`, calculate its last digit using `% 10`. Then calculate the remaining first two digits using `Math.floor(number / 10)`.
4. Given a number of seconds, calculate the number of whole minutes and remaining seconds.
5. Predict the output and explain the evaluation:
```js
console.log(5 + 5 + "Hello");
console.log("Hello" + 5 + 5);
console.log(5 + "5" + 5);
```

