const arr: number[] = [5, 2, 3, 7, 1, 4, 6, 55, 3];

// Sum & Average of array
const sum: number = arr.reduce((acc, curr) => acc + curr, 0);
const average: number = sum / arr.length;

console.log(`Sum: ${sum}`);
console.log(`Average: ${average}`);

// Max, Min & second max
const max: number = Math.max(...arr);
const min: number = Math.min(...arr);
const secondMax: number = arr.filter(num => num !== max).reduce((acc, curr) => Math.max(acc, curr));

console.log(`Max: ${max}`);
console.log(`Min: ${min}`);
console.log(`Second Max: ${secondMax}`);

// Reverse array & string, check palindrome 
const userName = "Muhammad Ubaid";
const reversedArray: number[] = arr.reverse();
const reversedString: string = userName.split('').reverse().join('');
const isPalindrome: boolean = userName.toLocaleLowerCase() === reversedString.toLocaleLowerCase();

console.log(`Reversed Array: ${reversedArray}`);
console.log(`Reversed String: ${reversedString}`);
console.log(`Is Palindrome: ${isPalindrome}`);

// Count the number/character frequency in array & string
let freq: { [key: number]: number } = {};
for (let x of arr) {
    freq[x] = freq[x] ? freq[x] + 1 : 1;
}

let charFreq: { [key: string]: number } = {};
for (let char of userName.toLowerCase()) {
    charFreq[char] = charFreq[char] ? charFreq[char] + 1 : 1;
}
console.log(`Frequency in Array:`, freq);
console.log(`Frequency in String:`, charFreq);

// Remove duplicate key orders;
const uniqueArr: number[] = [...new Set(arr)];
const uniqueString: string = [...new Set(userName)].join('');
console.log(`Unique Array: ${uniqueArr}`);
console.log(`Unique String: uniqueString}`);

// Sort array
const sortedArr: number[] = [...arr].sort((a, b) => a - b);
// const sortedArr: number[] = arr.sort((a,b) => a-b);
console.log(`Sorted Array: ${sortedArr}`);


// Factorial & prime check
const factorial = (n: number): number => {
    if (n < 0) return -1; // Factorial not defined for negative numbers
    if (n === 0 || n === 1) return 1;
    let result: number = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

const isPrime = (n: number): boolean => {
    if (n <= 1) return false;

    for (let i = 2; i < n; i++) {

        if (n == 2) return true;
        if (n % i == 0) return false;

    }

    return true;

}

console.log(`Factorial of 5: ${factorial(5)}`);
console.log(`Is 7 Prime: ${isPrime(7)}`);
console.log(`Is 10 Prime: ${isPrime(10)}`);

//Fibonacci series
const fibonacci = (n: number): number[] => {
    const fibSeries: number[] = [];
    let prev: number = 0, curr: number = 1, nextTerm: number;
    for (let i = 1; i <= n; i++) {
        fibSeries.push(prev);
        nextTerm = prev + curr;
        prev = curr;
        curr = nextTerm;


    }
    return fibSeries;
}

console.log(`Fibonacci series of 10 terms: ${fibonacci(5)}`);

