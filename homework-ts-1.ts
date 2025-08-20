// ====================
// Task 1
// Create 4 functions: `add`, `subtract`, `multiply`, `divide`.
// Each takes two `number` and returns a `number`.
// ====================

function add(a: number, b: number): number {
    return a + b;
}

function subtract(a: number, b: number): number {
    return a - b;
}

function multiply(a: number, b: number): number {
    return a * b;
}

function divide(a: number, b: number): number {
    if (b === 0) {
        console.log("Division by zero!");
        return NaN;
    }
    return a / b;
}

// ====================
// Task 2
// Create an interface `Operation` with fields: `name: string`, `symbol: string`,
// `operate: (a: number, b: number) => number`.
// ====================

interface Operation {
    name: string;
    symbol: string;
    operate: (a: number, b: number) => number;
}

// ====================
// Task 3
// Make an array of type `Operation[]`
// with at least 4 operations (+, −, *, /).
// ====================

const operations: Operation[] = [
    { name: "Addition", symbol: "+", operate: add },
    { name: "Subtraction", symbol: "-", operate: subtract },
    { name: "Multiplication", symbol: "*", operate: multiply },
    { name: "Division", symbol: "/", operate: divide },
];

// ====================
// Task 4
// Write a function `calculate(opSymbol: string, a: number, b: number): number` that finds the operation by symbol and executes it.
// If not found – print `"Unknown operation"` and return `NaN`.
// ====================

function calculate(opSymbol: string, a: number, b: number): number {
    const op = operations.find(o => o.symbol === opSymbol);
    if (!op) {
        console.log("Unknown operation");
        return NaN;
    }
    return op.operate(a, b);
}

// Примеры проверки
console.log(calculate("+", 5, 10)); // 15
console.log(calculate("-", 20, 7)); // 13
console.log(calculate("*", 3, 4));  // 12
console.log(calculate("/", 10, 2)); // 5
console.log(calculate("^", 2, 3));  // Unknown operation → NaN

// ====================
// Task 5 (prompt + console)
// Make a simple input using `prompt(...)` or `readline-sync`,
// where the user enters something like `5 * 10` and the program prints the result.
// ====================

//const input = prompt("Enter expression (example: 5 * 10):");

// if (input) {
//     const parts = input.split(" ");
//     if (parts.length === 3) {
//         const a: number = Number(parts[0]);
//         const symbol: string = parts[1];
//         const b: number = Number(parts[2]);
//         const result: number = calculate(symbol, a, b);
//         console.log("Result:", result);
//     } else {
//         console.log("Invalid input format");
//     }
// }

import * as readline from "readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter expression (e.g. 5 * 10): ", (input: string) => {
    //const parts: string[] = input.trim().split(" ");
    const parts: string[] = input.trim().split(/ *([+\-*/]) */);

    if (parts.length === 3) {
        const a: number = Number(parts[0]);
        const symbol: string = parts[1];
        const b: number = Number(parts[2]);
        const result: number = calculate(symbol, a, b);
        console.log("Result:", result);
    } else {
        console.log("Invalid input format");
    }

    rl.close();
});