// Reverse Words

const sentence: string = "hello world from aptech";

const resersedWords: string = sentence
    .split(" ")
    .map(word => word.split("").reverse().join(""))
    .join(" ");


console.log(resersedWords);

// Longest Word

const sentence2: string = "The quick brown fox jumps over the lazy dog";

const longestWord: string = sentence2
    .split(" ")
    .reduce((longest, current) => current.length > longest.length ? current: longest, "");

console.log(longestWord);


// Strings are Anagram?
const str1: string = "listen";
const str2: string = "silent";

const sorted1: string = str1.toLocaleLowerCase().split("").sort().join("");
const sorted2: string = str2.toLocaleLowerCase().split("").sort().join("");


const isAnagram: boolean = sorted1 === sorted2; 

console.log(isAnagram ? `${str1} and ${str2} are anagrams` : `${str1} and ${str2} are not anagrams`);

// Rotate Array Left by K positions
const arr: number[] = [1, 2, 3, 4, 5,6,7,8,9,10];
const k: number = 5;

const rotated: number[] = [...arr.slice(k), ...arr.slice(0,k)];
console.log(rotated.join(' '));

// Find Duplicate numbers

const arr2: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 1, 2, 3];

const freq: {[key: number]: number} = {};

for(let num of arr2){
    freq[num] = freq[num] ? freq[num] + 1 : 1;
}

const duplicates = Object.keys(freq).map(Number).filter(num => freq[num]>1).sort((a,b) => a-b);

console.log(duplicates);