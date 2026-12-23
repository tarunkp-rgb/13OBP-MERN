
## 1. Order of Operations (PEMDAS)

When an expression contains multiple operators, JavaScript follows a specific order to evaluate it.

PEMDAS stands for:

| Letter | Meaning        | Example   |
| ------ | -------------- | --------- |
| P      | Parentheses    | `(2 + 3)` |
| E      | Exponents      | `2 ** 3`  |
| M      | Multiplication | `4 * 5`   |
| D      | Division       | `10 / 2`  |
| A      | Addition       | `5 + 3`   |
| S      | Subtraction    | `10 - 4`  |

### Example 1: Multiplication Before Addition

```javascript
let result = 10 + 5 * 2;

console.log(result);
```

**Output:**
```text
20
```

**Explanation:**
1. Multiplication first: `5 * 2 = 10`
2. Addition next: `10 + 10 = 20`

### Example 2: Parentheses Change the Order

```javascript
let result = (10 + 5) * 2;

console.log(result);
```

**Output:**
```text
30
```

**Explanation:**
1. Parentheses first: `10 + 5 = 15`
2. Multiplication next: `15 * 2 = 30`

### Example 3: Multiplication and Division

```javascript
let result = 20 / 5 * 2;

console.log(result);
```

**Output:**
```text
8
```

Multiplication and division have the same precedence, so JavaScript evaluates them from left to right.

- `20 / 5 = 4`
- `4 * 2 = 8`

### Example 4: Addition and Subtraction

```javascript
let result = 20 - 5 + 3;

console.log(result);
```

**Output:**
```text
18
```

Addition and subtraction have the same precedence, so they are evaluated from left to right.

> **Important:** PEMDAS does not mean multiplication always comes before division, or addition always comes before subtraction. Operators with the same precedence are generally evaluated according to their associativity.

---

## 2. Compound Assignment Operators

Compound assignment operators provide a shorter way to update the value of a variable.

### Addition Assignment (`+=`)

Adds a value to the existing variable.

```javascript
let marks = 50;

marks += 10;

console.log(marks);
```

**Output:**
```text
60
```

Equivalent to:

```javascript
marks = marks + 10;
```

### Subtraction Assignment (`-=`)

Subtracts a value from the existing variable.

```javascript
let balance = 100;

balance -= 25;

console.log(balance);
```

**Output:**
```text
75
```

Equivalent to:

```javascript
balance = balance - 25;
```

### Multiplication Assignment (`*=`)

Multiplies the existing variable by a value.

```javascript
let price = 200;

price *= 2;

console.log(price);
```

**Output:**
```text
400
```

Equivalent to:

```javascript
price = price * 2;
```

### Division Assignment (`/=`)

Divides the existing variable by a value.

```javascript
let total = 100;

total /= 4;

console.log(total);
```

**Output:**
```text
25
```

Equivalent to:

```javascript
total = total / 4;
```

### Summary

| Operator | Meaning | Equivalent |
|---|---|---|
| `+=` | Add and assign | `x = x + value` |
| `-=` | Subtract and assign | `x = x - value` |
| `*=` | Multiply and assign | `x = x * value` |
| `/=` | Divide and assign | `x = x / value` |

### Example: Updating a Score

```javascript
let score = 10;

score += 5;
score *= 2;
score -= 4;

console.log(score);
```

**Output:**
```text
26
```

Step-by-step:
- `10 + 5 = 15`
- `15 * 2 = 30`
- `30 - 4 = 26`

---

## 3. `Math.round()`

`Math.round()` rounds a number to the nearest integer.

### Syntax

```javascript
Math.round(number);
```

### Examples

```javascript
console.log(Math.round(4.2));
console.log(Math.round(4.7));
console.log(Math.round(4.5));
```

**Output:**
```text
4
5
5
```

- Decimal part less than `0.5` generally rounds down.
- Decimal part of `0.5` or greater generally rounds up for positive values.

### Negative Number Example

```javascript
console.log(Math.round(-4.2));
console.log(Math.round(-4.5));
console.log(Math.round(-4.7));
```

**Output:**
```text
-4
-4
-5
```

**Use case:** Rounding a calculated average or displaying an approximate whole-number value.

---

## 4. `Math.floor()`

`Math.floor()` returns the largest integer that is less than or equal to the given number.

In simple terms, it rounds down toward negative infinity.

### Syntax

```javascript
Math.floor(number);
```

### Examples

```javascript
console.log(Math.floor(4.9));
console.log(Math.floor(4.1));
console.log(Math.floor(4.0));
```

**Output:**
```text
4
4
4
```

### Negative Number Example

```javascript
console.log(Math.floor(-4.2));
console.log(Math.floor(-4.9));
```

**Output:**
```text
-5
-5
```

A common beginner mistake is thinking that `Math.floor(-4.2)` returns `-4`. It actually returns `-5`, because `-5` is the greatest integer that is less than or equal to `-4.2`.

**Use case:** Getting a whole-number value by rounding downward, such as calculating a whole number of groups or units.

---

## 5. `Math.ceil()`

`Math.ceil()` returns the smallest integer that is greater than or equal to the given number.

In simple terms, it rounds up toward positive infinity.

### Syntax

```javascript
Math.ceil(number);
```

### Examples

```javascript
console.log(Math.ceil(4.1));
console.log(Math.ceil(4.9));
console.log(Math.ceil(4.0));
```

**Output:**
```text
5
5
4
```

### Negative Number Example

```javascript
console.log(Math.ceil(-4.2));
console.log(Math.ceil(-4.9));
```

**Output:**
```text
-4
-4
```

### Comparison

| Number | `Math.round()` | `Math.floor()` | `Math.ceil()` |
|---|---:|---:|---:|
| `4.2` | 4 | 4 | 5 |
| `4.5` | 5 | 4 | 5 |
| `4.8` | 5 | 4 | 5 |
| `-4.2` | -4 | -5 | -4 |
| `-4.5` | -4 | -5 | -4 |
| `-4.8` | -5 | -5 | -4 |

**Use case:** `Math.ceil()` is useful when a partial unit must count as a whole unit.

Example: If 11 students need to be placed in groups of 4, the number of groups required is:

```javascript
let students = 11;
let groupSize = 4;

let groups = Math.ceil(students / groupSize);

console.log(groups);
```

**Output:**
```text
3
```

---

## 6. `toFixed()`

`toFixed()` formats a number using a specified number of digits after the decimal point.

### Syntax

```javascript
number.toFixed(digits);
```

- `digits` specifies how many decimal places to display.
- It can be from `0` to `100`.
- If omitted, it defaults to `0`.
- It returns a **string**, not a number.

### Example 1: Two Decimal Places

```javascript
let price = 45.6789;

console.log(price.toFixed(2));
```

**Output:**
```text
45.68
```

### Example 2: Zero Decimal Places

```javascript
let price = 45.6789;

console.log(price.toFixed(0));
```

**Output:**
```text
46
```

### Example 3: Adding Decimal Places

```javascript
let number = 5;

console.log(number.toFixed(2));
```

**Output:**
```text
5.00
```

### Important: `toFixed()` Returns a String

```javascript
let number = 12.345;

let result = number.toFixed(2);

console.log(result);
console.log(typeof result);
```

**Output:**
```text
12.35
string
```

If you need a number for further calculations, you can convert it:

```javascript
let result = Number(number.toFixed(2));

console.log(typeof result);
```

**Output:**
```text
number
```

> **Note:** `toFixed()` is useful for formatting values for display, such as prices. JavaScript floating-point calculations can sometimes produce unexpected decimal results, so `toFixed()` should not be treated as a complete solution for precise financial arithmetic.

---

##  7. Infinity

In JavaScript, `Infinity` represents a numeric value larger than any finite number.

JavaScript supports:
- `Infinity`
- `-Infinity`

### Example 1: Division by Zero

```javascript
console.log(10 / 0);
```

**Output:**
```text
Infinity
```

### Example 2: Negative Infinity

```javascript
console.log(-10 / 0);
```

**Output:**
```text
-Infinity
```

### Example 3: Infinity Is a Number

```javascript
console.log(typeof Infinity);
```

**Output:**
```text
number
```

Although it represents an infinite value, its JavaScript type is `number`.

### Example 4: Comparing Infinity

```javascript
console.log(Infinity > 1000000);
console.log(Infinity > Infinity);
console.log(-Infinity < 0);
```

**Output:**
```text
true
false
true
```

Infinity is not equal to itself when compared using `>`; it is equal to itself using `===`.

```javascript
console.log(Infinity === Infinity);
```

**Output:**
```text
true
```

### Example 5: Infinity Minus Infinity

```javascript
console.log(Infinity - Infinity);
```

**Output:**
```text
NaN
```

`NaN` means **Not a Number**. It represents an invalid or undefined numeric result.

### Example 6: Checking for Infinity

```javascript
let result = 10 / 0;

console.log(Number.isFinite(result));
console.log(Number.isInfinite); // This is not a standard JavaScript method
console.log(result === Infinity);
```

**Output:**
```text
false
undefined
true
```

A useful way to check for finite numbers is:

```javascript
console.log(Number.isFinite(100));
console.log(Number.isFinite(Infinity));
console.log(Number.isFinite(-Infinity));
console.log(Number.isFinite(NaN));
```

**Output:**
```text
true
false
false
false
```

---

# Practice Questions

## A. Predict the Output

Try solving these before running the code.

### Question 1

```javascript
let result = 10 + 4 * 3 - 2;

console.log(result);
```

### Question 2

```javascript
let result = (10 + 4) * (3 - 2);

console.log(result);
```

### Question 3

```javascript
let x = 10;

x += 5;
x *= 2;
x -= 4;
x /= 2;

console.log(x);
```

### Question 4

```javascript
console.log(Math.round(7.5));
console.log(Math.floor(7.5));
console.log(Math.ceil(7.5));
```

### Question 5

```javascript
console.log(Math.floor(-2.1));
console.log(Math.ceil(-2.1));
console.log(Math.round(-2.1));
```

### Question 6

```javascript
let number = 12.3456;

console.log(number.toFixed(1));
console.log(number.toFixed(3));
console.log(typeof number.toFixed(2));
```

### Question 7

```javascript
console.log(5 / 0);
console.log(-5 / 0);
console.log(0 / 0);
```

### Question 8

```javascript
console.log(Infinity + 100);
console.log(Infinity * 2);
console.log(Infinity - Infinity);
```

## B. Programming Practice

1. Create a variable containing a student's marks. Increase the marks by 10 using `+=` and print the updated score.
2. A product costs ₹499.99. Display the price with exactly two decimal places using `toFixed()`.
3. Given a decimal number, print its rounded, floored, and ceiled values.
4. There are 53 students. Each classroom can hold 20 students. Use `Math.ceil()` to calculate how many classrooms are required.
5. A shop has 100 items. Sell 15 items, then receive 25 new items. Use compound assignment operators to update the stock.
6. Calculate the average of three numbers and display it with two decimal places.
7. Predict and explain why `Math.floor(-8.3)` and `Math.ceil(-8.3)` return different results.
8. Write a program that divides a number by zero and checks whether the result is finite using `Number.isFinite()`.

---

# Quick Revision

| Topic | Key Point |
|---|---|
| PEMDAS | Determines operator precedence |
| `+=` | Adds and updates a variable |
| `-=` | Subtracts and updates a variable |
| `*=` | Multiplies and updates a variable |
| `/=` | Divides and updates a variable |
| `Math.round()` | Rounds to the nearest integer |
| `Math.floor()` | Rounds down toward negative infinity |
| `Math.ceil()` | Rounds up toward positive infinity |
| `toFixed()` | Formats decimal places and returns a string |
| `Infinity` | Represents an infinite numeric value |
| `Number.isFinite()` | Checks whether a value is a finite number |
