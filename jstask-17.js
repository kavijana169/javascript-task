
//Create a program to determine whether a given number is prime or not.

function Prime(num) {
  if (num <= 1) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;

  for (let i = 3; i * i <= num; i += 2) {
    if (num % i === 0) {
      return false;
    }
  }

  return true;
}

console.log(Prime(7)); 
 



//Write a program to calculate the sum of digits of a given number.


function sumOfDigits(num) {
 
  if (num < 0) {
    num = num * -1;
  }

  let sum = 0;

  while (num > 0) {
    let digit = num % 10;      
    sum += digit;

    num = (num - digit) / 10;  
  }

  return sum;
}

console.log(sumOfDigits(1234)); 
 

//Implement a function to calculate the power of a number.

function power(number, power) {
  let result = 1;

  if (power < 0) {
    let posExp = -power;
    for (let i = 0; i < posExp; i++) {
      result = result * number;
    }
    return 1 / result;
  }


  for (let i = 0; i < power; i++) {
    result = result * number;
  }

  return result;
}

console.log(power(2, 3)); 
 

