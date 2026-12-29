# JavaScript: Conditional Statements and Logical Operators

## Learning Objectives

-   Understand comparison operators and type coercion.
-   Implement decision-making using conditional statements.
-   Combine conditions using logical operators.
-   Understand truthy and falsy values, precedence, and short-circuit evaluation.

## 1. Comparison Operators

Comparison operators compare two operands and return a Boolean (`true` or `false`).

  Operator   Meaning                    Example       Result
  ---------- -------------------------- ------------- ---------
  `==`       Loose equality             `5 == "5"`    `true`
  `===`      Strict equality            `5 === "5"`   `false`
  `!=`       Loose inequality           `5 != "5"`    `false`
  `!==`      Strict inequality          `5 !== "5"`   `true`
  `<`        Less than                  `3 < 5`       `true`
  `>`        Greater than               `3 > 5`       `false`
  `<=`       Less than or equal to      `5 <= 5`      `true`
  `>=`       Greater than or equal to   `7 >= 5`      `true`

### Loose vs. Strict Equality

Loose equality may convert operand types before comparing them. This is called **type coercion**. Strict equality does not perform type coercion.

``` javascript
console.log(10 == "10");    // true
console.log(10 === "10");   // false
console.log(0 == false);    // true
console.log(0 === false);   // false
console.log(null == undefined);  // true
console.log(null === undefined); // false
console.log(NaN === NaN);   // false
```

Prefer `===` and `!==` unless coercion is intentionally required. Objects and arrays are compared by identity, not by their contents.

``` javascript
console.log([] === []); // false
const a = [];
const b = a;
console.log(a === b); // true
```

### Comparing Strings

When both operands are strings, relational comparison uses lexicographic UTF-16 code unit ordering. When one operand is a number and the other a string, numeric conversion generally occurs.

``` javascript
console.log("apple" < "banana"); // true
console.log("10" < "2");         // true
console.log("10" < 2);           // false
```

## 2. Conditional Statements

Conditional statements allow a program to choose which block of code to execute. Conditions are evaluated according to their truthiness.

### 2.1 if Statement

``` javascript
const age = 20;
if (age >= 18) {
    console.log("Eligible to vote");
}
```

### 2.2 if...else Statement

``` javascript
const number = 7;
if (number % 2 === 0) {
    console.log("Even");
} else {
    console.log("Odd");
}
```

### 2.3 if...else if...else Statement

Conditions are checked from top to bottom. Only the first matching branch executes. The final `else` executes when no previous condition is truthy.

``` javascript
const marks = 76;
if (marks < 0 || marks > 100) {
    console.log("Invalid marks");
} else if (marks >= 90) {
    console.log("A");
} else if (marks >= 75) {
    console.log("B");
} else if (marks >= 60) {
    console.log("C");
} else if (marks >= 40) {
    console.log("D");
} else {
    console.log("Fail");
}
```

### 2.4 Independent if Statements vs. else if

Independent `if` statements can execute multiple blocks. An `else if` chain executes at most one branch.

``` javascript
const x = 15;
if (x > 5) console.log("A");
if (x > 10) console.log("B");
// A, B

if (x > 5) console.log("A");
else if (x > 10) console.log("B");
// A
```

### 2.5 Nested Conditions

``` javascript
const age = 22;
const hasLicense = true;
if (age >= 18) {
    if (hasLicense) {
        console.log("Allowed to drive");
    } else {
        console.log("License required");
    }
} else {
    console.log("Underage");
}
```

## 3. Logical Operators

  Operator   Name   Purpose
  ---------- ------ -------------------------------------------
  `&&`       AND    Both conditions must be truthy
  `\|\|`     OR     At least one condition must be truthy
  `!`        NOT    Reverses truthiness and returns a Boolean

### Truth Table (Boolean Operands)

  A       B       A AND B   A OR B   NOT A
  ------- ------- --------- -------- -------
  true    true    true      true     false
  true    false   false     true     false
  false   true    false     true     true
  false   false   false     false    true

``` javascript
const age = 21;
const hasID = true;
console.log(age >= 18 && hasID); // true

const isAdmin = false;
const isOwner = true;
console.log(isAdmin || isOwner); // true
console.log(!isAdmin);           // true
```

### De Morgan's Laws

For Boolean conditions, `!(A && B)` is equivalent to `!A || !B`, and `!(A || B)` is equivalent to `!A && !B`.

## 4. Truthy and Falsy Values

JavaScript converts values to Boolean when evaluating conditions. Falsy values behave like `false`; all other values are truthy, apart from the legacy browser-specific `document.all` exception.

  Falsy value   Description
  ------------- ------------------------------
  `false`       Boolean false
  `0`, `-0`     Numeric zero
  `0n`          BigInt zero
  `""`          Empty string
  `null`        Intentional absence of value
  `undefined`   Undefined value
  `NaN`         Not a Number

Common truthy values include `"0"`, `"false"`, `" "`, `-1`, `[]`, `{}` and functions.

``` javascript
console.log(Boolean("false")); // true
console.log(Boolean([]));      // true
console.log(Boolean(0));       // false
console.log(!!"hello");        // true
```

Truthiness is not the same as loose equality. For example, `[]` is truthy even though `[] == false` evaluates to `true`.

## 5. Logical Operator Precedence

Among logical operators, precedence is `!` first, then `&&`, then `||`. Parentheses explicitly group expressions.

``` javascript
console.log(true || false && false);   // true
console.log((true || false) && false); // false
console.log(!true || true && true);    // true
```

The last expression is grouped as `(!true) || (true && true)`. Precedence determines grouping; short-circuiting determines whether an operand is evaluated at all.

Relational and equality operators bind more tightly than `&&` and `||`, but less tightly than unary `!`. Use `!(age >= 18)` rather than `!age >= 18` to negate a comparison.

## 6. Short-Circuit Evaluation

JavaScript evaluates logical operands from left to right and may skip the right operand. Unlike `!`, `&&` and `||` return operand values, not necessarily Booleans.

### AND (`&&`)

Returns the first falsy operand, or the last operand if all are truthy.

``` javascript
console.log(0 && "Hello");     // 0
console.log("Hi" && 42);       // 42
console.log(true && false);    // false
```

### OR (`||`)

Returns the first truthy operand, or the last operand if all are falsy.

``` javascript
console.log("" || "Guest"); // Guest
console.log(0 || 10);       // 10
console.log(null || false); // false
```

### Skipping Function Calls

``` javascript
function greet() {
    console.log("Hello");
    return true;
}
false && greet(); // greet is not called
true || greet();  // greet is not called
true && greet();  // prints Hello
```

### Practical Applications

``` javascript
const user = null;
console.log(user && user.name); // null; property access is skipped

const username = "";
console.log(username || "Guest"); // Guest
```

Be careful with defaults: `0 || 100` returns `100`, even if zero is valid. When only `null` and `undefined` should trigger a default, use the nullish coalescing operator (`??`): `0 ?? 100` returns `0`.

## 7. Common Mistakes

-   Using assignment `=` instead of comparison `===` in a condition.
-   Assuming `"false"`, `[]` or `{}` are falsy.
-   Writing `18 <= age <= 60` instead of `age >= 18 && age <= 60`.
-   Writing `x === 1 || 2` instead of `x === 1 || x === 2`.
-   Placing broad conditions before more specific conditions in an `else if` chain.
-   Assuming logical operators always return Booleans.

------------------------------------------------------------------------

# Practice Questions

## Section A: Multiple Choice Questions

1.  What is `5 == "5"`? A. true B. false C. undefined D. Error
2.  What is `5 === "5"`? A. true B. false C. null D. Error
3.  Which is falsy? A. `[]` B. `"0"` C. `0` D. `{}`
4.  What is `!"false"`? A. true B. false C. "true" D. Error
5.  What is `true || false && false`? A. true B. false C. null D. Error
6.  What is `0 || 20`? A. true B. 0 C. 20 D. false
7.  What is `"hello" && 10`? A. true B. "hello" C. 10 D. false
8.  What is `null === undefined`? A. true B. false C. null D. Error
9.  How many branches can execute in one `if...else if...else` chain? A. All B. At most one C. Exactly two D. None ever
10. Which expression checks whether `x` is between 10 and 20 inclusive? A. `10 <= x <= 20` B. `x >= 10 || x <= 20` C. `x >= 10 && x <= 20` D. `x === 10 && x === 20`
11. What is `Boolean([])`? A. false B. true C. undefined D. Error
12. What is `"10" < "2"`? A. true B. false C. 10 D. Error
13. Which operator has the highest precedence among these? A. `||` B. `&&` C. `!` D. All equal
14. In `false && calculate()`, what happens? A. Function executes B. Function is skipped C. Error always occurs D. Result is undefined
15. What is `NaN === NaN`? A. true B. false C. NaN D. Error

## Section B: Conceptual Questions

1.  Explain the difference between `==` and `===` with three examples.
2.  What is type coercion? Why can it cause unexpected results?
3.  Differentiate between independent `if` statements and an `else if` chain.
4.  Why does the order of conditions matter in an `else if` chain?
5.  Explain truthy and falsy values. List all ordinary falsy values.
6.  Why are `"false"` and an empty array truthy?
7.  Explain why `[] == false` does not mean that an empty array is falsy.
8.  Explain operator precedence and the role of parentheses.
9.  What is short-circuit evaluation? Explain with both AND and OR.
10. Why do `&&` and `||` sometimes return non-Boolean values?
11. Why can using `||` to assign default values introduce bugs?
12. Explain why `x === 1 || 2` does not correctly check two possible values.
13. Explain why chained comparisons such as `10 < x < 20` are unreliable in JavaScript.
14. Rewrite `!(isAdmin || isOwner)` using De Morgan's law.

## Section C: Predict the Output

Predict each output before executing the code. Explain your reasoning.

``` javascript
// Q1
console.log(0 == false, 0 === false);
// Q2
console.log(null == undefined, null === undefined);
// Q3
console.log("" || "Guest", "" && "Guest");
// Q4
console.log(![], !!{});
// Q5
console.log(false || true && false);
// Q6
console.log((false || true) && true);
// Q7
console.log(1 && 2 && 0 && 4);
// Q8
console.log(null || 0 || "JavaScript");
// Q9
console.log("10" < "2", "10" < 2);
// Q10
let x = 0;
false && ++x;
true || ++x;
console.log(x);
// Q11
let marks = 95;
if (marks >= 40) console.log("Pass");
else if (marks >= 90) console.log("Excellent");
// Q12
console.log(10 < 5 < 20);
// Q13
console.log(0 || 100, 0 ?? 100);
// Q14
console.log([] == false, Boolean([]));
// Q15
let n = 2;
console.log(n === 1 || 2);
```

## Section D: Coding Practice

Write JavaScript programs or functions for the following problems. Test normal cases, boundary cases and invalid inputs where applicable. Use conditional statements and logical operators; no loops are required.

### Level 1 --- Beginner

  -----------------------------------------------------------------------------------------------------------------------------------------------
  No.               Problem                      Requirements                                                                  Example
  ----------------- ---------------------------- ----------------------------------------------------------------------------- ------------------
  1                 Positive, negative or zero   Classify a number                                                             `-5` → Negative

  2                 Even or odd                  Accept an integer                                                             `8` → Even

  3                 Voting eligibility           Age must be at least 18; reject negative ages                                 `18` → Eligible

  4                 Maximum of two               Handle equal numbers                                                          `5, 9` → 9

  5                 Maximum of three             Handle ties                                                                   `7, 12, 12` → 12

  6                 Divisibility                 Check divisibility by both 3 and 5                                            `15` → true

  7                 Range validation             Check inclusive range 1--100                                                  `100` → true

  8                 Grade calculator             A: 90+, B: 75+, C: 60+, D: 40+, otherwise Fail; reject marks outside 0--100   `75` → B
  -----------------------------------------------------------------------------------------------------------------------------------------------

### Level 2 --- Intermediate

9.  **Leap year:** A year is a leap year if divisible by 400, or divisible by 4 but not 100. Test 1900, 2000, 2024 and 2025.
10. **Triangle validity:** Given three positive side lengths, determine whether each pair sums to more than the remaining side. Example: `3, 4, 5` → Valid.
11. **Triangle classification:** After validating the sides, classify as equilateral, isosceles or scalene.
12. **Login system:** Grant access only when both username and password match predefined values. Return distinct messages for missing fields and incorrect credentials. This is a conditional-logic exercise, not production authentication.
13. **Simple calculator:** Accept two numbers and one operator (`+`, `-`, `*`, `/`). Reject unsupported operators and division by zero.
14. **Character classifier:** Given one ASCII character, classify it as uppercase, lowercase, digit or special character. Reject inputs whose length is not one.
15. **FizzBuzz for one number:** Return `FizzBuzz` if divisible by both 3 and 5, `Fizz` for 3, `Buzz` for 5, otherwise the number.
16. **Default username:** Return `Guest` when the username is an empty string, `null` or `undefined`; otherwise return the username.

### Level 3 --- Real-World Case Studies

17. **ATM withdrawal:** Allow withdrawal only if the amount is positive, a multiple of 100, and no greater than the balance. Return the remaining balance or an appropriate error. Test balance 5000 and amount 1200 → 3800.
18. **E-commerce discount:** Orders of ₹5,000 or more receive 20%; orders of ₹2,000 or more receive 10%; others receive no discount. Premium members receive an additional 5 percentage points. Reject negative order amounts. Calculate the final price. Example: ₹5,000, premium → ₹3,750.
19. **Scholarship eligibility:** A student qualifies if marks are at least 85 and family income is at most ₹300,000, or marks are at least 95 regardless of income. Reject invalid marks and negative income. Test marks 96 and income ₹500,000 → Eligible.
20. **Role-based access:** Admins may edit any document; editors may edit only their own documents; viewers cannot edit. Given role and ownership, return whether editing is permitted.
21. **Shipping charges:** Shipping is free for premium members or orders of at least ₹1,000. Otherwise, local shipping costs ₹50 and remote shipping costs ₹100. Reject invalid order amounts and unknown regions.
22. **Loan eligibility (simplified exercise):** Approve when age is 21--60 inclusive, monthly income is at least ₹30,000 and credit score is at least 700. Reject invalid input and return the first failed eligibility reason.
23. **Exam eligibility:** A student may sit an exam if attendance is at least 75%, or attendance is at least 60% with an approved medical exemption. All students must have paid fees. Reject attendance outside 0--100.
24. **Short-circuit function execution:** Implement `performAction(isLoggedIn, hasPermission)` so that a supplied action function is called only when both conditions are truthy. Verify using a counter that denied actions never execute.

------------------------------------------------------------------------

