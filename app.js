// Sec 'A': Counting And Printing
// 1. Write a Program to print numbers from 1 to 10
console.log("\n \n Sec 'A'");

for (let i = 1; i <= 10; i++) {
    console.log(i);

}
// 2. Write a program to print numbers from 10 to 1
for (let i = 10; i >= 1; i--) {
    console.log(i);

}
// 3.  Write a program to print numbers from 5 to 15
for (let i = 5; i <= 15; i++) {
    console.log(i)
}
// 4. Write a program to print numbers from 0 to 20
for (let i = 0; i <= 20; i++) {
    console.log(i);
}

// Sec 'B': Even And Odd numbers
// 1. Write a program to print all even numbers from 1 to 20.
console.log("\n \n Sec 'B'");

for (let i = 2; i <= 20; i += 2) {
    console.log(i);
}

// 2. Write a program to print all odd numbers from 1 to 20.
for (let i = 1; i <= 20; i += 2) {
    console.log(i);

}

// 3. Write a program to print numbers divisible by 5 from 1 to 50.
for (let i = 0; i <= 50; i += 5) {
    console.log(i);

}

// Sec 'C': Calculations Using Loop
console.log("\n\n Sec 'C'");

// 1. Write a program to find the sum of numbers from 1 to 10.
let sum = 0;
for (let i = 1; i <= 10; i++) {
    sum += i;
}
console.log("The sum is", sum);

// 2. Write a program to find the sum of even numbers from 1 to 20.
sum = 0;
for (let i = 2; i <= 20; i += 2) {
    sum += i;
}
console.log("The sum is: ", sum);

// 3. Write a program to print the square of numbers from 1 to 10.
let sqr = 0;
for (let i = 1; i <= 10; i += 1) {
    sqr = i * i;
    console.log("The Square of", i, "is: ", sqr);
}

// Sec 'D': Multiplication Tables
console.log("\n\n Sec 'D'");

// 1. Write a program to print the table of 2.
let tablelength = 10 // or prompt
let num = 2;
console.log("Table of " + num);

for (let i = 1; i <= tablelength; i++) {
    console.log(num + " x " + i + " = " + (num * i));
}

console.log("\n");


// 2. Write a program to print the table of 5.
tablelength = 10 // or prompt
num = 5;
console.log("Table of " + num);

for (let i = 1; i <= tablelength; i++) {
    console.log(num + " x " + i + " = " + (num * i));
}
console.log("\n");


// 3. Write a program to print the table of a given number (take input from the user)
tablelength = 10 // or prompt
num = +prompt("Enter Your Number");
console.log("Table of " + num);

for (let i = 1; i <= tablelength; i++) {
    console.log(num + " x " + i + " = " + (num * i));
}

console.log("\n");

// Section E: Thinking Questions
// 1. Write a program to count how many numbers between 1 and 50 are even.
let count = 0;
for (let i = 1; i <= 50; i++) {
    if (i % 2 === 0) {
        count++;
    }
}
console.log(count + " numbers are even from 1 to 50 \n");
// 2. Write a program to count how many numbers between 1 and 100 are divisible by 3.
count = 0;
for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0) {
        count++;
    }
}
console.log(count + " numbers are divisible by 3 from 1 to 100 \n");

/// assignment completed :)







