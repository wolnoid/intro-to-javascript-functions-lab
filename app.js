/*
Exercise 1: maxOfTwoNumbers()

In this exercise, create a function named maxOfTwoNumbers. 
It should take two numbers as inputs and return the larger number. 
If they're equal, return either one.

Exercise 1 has been completed for you:
*/

function maxOfTwoNumbers (x, y) {
    return x > y ? x : y
}

console.log('Exercise 1 Result:', maxOfTwoNumbers(12, 2));



/*
Exercise 2: isAdult()

Write a function named isAdult. It should take an age (number) 
and return 'Adult' if the age is 18 or over and 'Minor' otherwise.

Example: isAdult(21) should return 'Adult'.

Complete the exercise in the space below:
*/

function isAdult (age) {
    return age >= 18 ? 'Adult' : 'Minor'
}

console.log('Exercise 2 Result:', isAdult(16));



/*
Exercise 3: isCharAVowel()

Write a function named isCharAVowel that takes a single character as 
an argument. It should return true if the character is a vowel and 
false otherwise. For the purposes of this exercise, the character 
y should not be considered a vowel.

Example: isCharAVowel('a') should return true.

Complete the exercise in the space below:
*/

function isCharAVowel (character) {
    const vowels = ['a', 'e', 'i', 'o', 'u']
    character = character.trim().toLowerCase()
    return vowels.includes(character)
}

console.log('Exercise 3 Result:', isCharAVowel("y"));



/*
Exercise 4: generateEmail()

Create a function named generateEmail. It should take two strings: 
a name and a domain. It should return a simple email address.

Example: generateEmail('johnsmith', 'example.com') 
should return 'johnsmith@example.com'.

Complete the exercise in the space below:
*/

const generateEmail = (name, domain) => `${name}.${domain}`

console.log('Exercise 4 Result:', generateEmail("johnsmith", "example.com"));



/*
Exercise 5: greetUser()

Define a function called greetUser. It should take a name and a 
time of day (morning, afternoon, evening) and return a personalized 
greeting.

Example: greetUser('Sam', 'morning') should return "Good morning, Sam!"

Complete the exercise in the space below:
*/

const greetUser = (name, timeOfDay) => greeting = `Good ${timeOfDay}, ${name}`

console.log('Exercise 5 Result:', greetUser("Ricardo", "evening"));



/*
Exercise 6: maxOfThree()

Define a function, maxOfThree. It should accept three numbers 
and return the largest among them.

Example: maxOfThree(17, 4, 9) should return 17.

Complete the exercise in the space below:
*/

const maxOfThree = (...numbers) => Math.max(...numbers)

console.log('Exercise 6 Result:', maxOfThree(10, 8, 12));



/*
Exercise 7: calculateTip()

Create a function called calculateTip. It should take two arguments: 
the bill amount and the tip percentage (as a whole number). 
The function should return the amount of the tip.

Example: calculateTip(50, 20) should return 10.

Complete the exercise in the space below:
*/

const calculateTip = (billAmount, tipPercentage) => billAmount*(tipPercentage/100)

console.log('Exercise 7 Result:', calculateTip(50, 20));



/*
Exercise 8: convertTemperature()

Write a function named convertTemperature. 
It takes two arguments: a temperature and a string representing the 
scale ('C' for Celsius, 'F' for Fahrenheit). 
Convert the temperature to the other scale.

Example: convertTemperature(32, 'C') should return 89.6 (Fahrenheit).
Example: convertTemperature(32, 'F') should return 0 (Celsius).

Complete the exercise in the space below:
*/

function convertTemperature (temperature, scale) {
    scale = scale.toLowerCase().trim()
    switch (scale) {
        case 'f':
        case 'fahrenheit':
            convertedTemp = (temperature - 32) * 5/9
            return convertedTemp
        case 'c':
        case 'celsius':
            convertedTemp = temperature*(9/5) + 32
            return convertedTemp
        default:
            return 'Invalid scale!'
    }
}

console.log('Exercise 8 Result:', convertTemperature(28, "F"));



/*
Exercise 9: basicCalculator()

Create a function named basicCalculator. 
It should take three arguments: two numbers and a string representing 
an operation ('add', 'subtract', 'multiply', 'divide'). 
Perform the provided operation on the two numbers. 
In operations where the order of numbers is important, 
treat the first parameter as the first operand and the 
second parameter as the second operand.

Example: basicCalculator(10, 5, 'subtract') should return 5.

Complete the exercise in the space below:
*/

function basicCalculator (num1, num2, operand) {
    switch (operand) {
        case 'add':
        case '+':
            result = num1 + num2
            return result
        case 'subtract':
        case '-':
            result = num1 - num2
            return result
        case 'multiply':
        case '*':
            result = num1 * num2
            return result
        case 'divide':
        case '/':
            result = num1 / num2
            return result
        default:
            return 'Invalid operand!'
    }
}


console.log('Exercise 9 Result:', basicCalculator(10, 5, "divide"));



/*
Exercise 10: calculateGrade()

Define a function called calculateGrade. 
It should take a numerical score and return the corresponding letter 
grade (A, B, C, D, F). 

For example, 90 and above yields an 'A', 80-89 is a 'B', 
and 70-79 is a 'C', 60-69 is a 'D' and anything lower than a 60 is an 'F'.

Example: calculateGrade(100) should return A.

Complete the exercise in the space below:
*/

function calculateGrade (score) {
    if (score >= 90) {
        return 'A'
    } else if (score >= 80) {
        return 'B'
    } else if (score >= 70) {
        return 'C'
    } else if (score >= 60) {
        return 'D'
    } else if (60 > score) {
        return 'F'
    } else if (typeof score !== Number) {
        return 'Invalid input!'
    }
}

console.log('Exercise 10 Result:', calculateGrade(85));



/*
Exercise 11: createUsername()

Define a function called createUsername. 
It should take a first name and a last name and return a username. 

The username should be a combination of the following:
- The first three letters of the first name.
- The first three letters of the last name.
- The total character count of the first and last name combined.

Example: createUsername('Samantha', 'Green') should return 'SamGre13'.

Complete the exercise in the space below:
*/

function createUsername (firstName, lastName) {
    one = firstName.slice(0, 3)
    two = lastName.slice(0, 3)
    three = firstName.length + lastName.length
    return (one + two + three)
}

console.log('Exercise 11 Result:', createUsername("Jan", "Vennegoor of Hesselink"));



/*
Exercise 12: numArgs()

Challenge yourself with numArgs. 
This function should return the count of arguments passed to it when called.

Complete the exercise in the space below:
*/

function numArgs (...things) {
    return things.length
}

console.log('Exercise 12 Result:', numArgs(1, 2, 3, 4, 5, 6));
