
let word: string = "hello world from my house";
function reverWord() {
    return word.split(" ").map(w => w.split("").reverse().join('')).join(' ')
}

console.log(reverWord());

function CountVowels() {
    // Matches all 'a', 'e', 'i', 'o', 'u' characters globally (g) and case-insensitively (i)
    const matches = word.match(/[aeiou]/gi);
    return matches ? matches.length : 0;
    // let vowels = 'aeiou';
    // let count: number = 0;

    // for (let char of word) {
    //     if (vowels.includes(char)) {
    //         count++
    //     }
    // }
    // return count;
}

console.log(CountVowels());

function Palindrome() {
    let word = "A man a plan a canal Panama";
    let modifyword = word.toLocaleLowerCase().split(' ').join('')
    let reverseWord = word.toLowerCase().split(" ").join('').split('').reverse().join('');


    console.log(modifyword === reverseWord ? true : false);
}

Palindrome();

function longesWord() {
    let word = "The quick brown fox jumps over the lazy dog";
    let words = word.split(' ');
    let longest = "";

    for (let i = 0; i < words.length; i++) {
        if (words[i].length > longest.length) {
            longest = words[i]
        }
    }
    console.log(longest);
}

longesWord();

function anagram(){
    let word1='silent';
    let word2='listen';

   let sort1 = word1.split("").sort().join('');
   let sort2 = word2.split("").sort().join('');
   
   let isAnagram = sort1 === sort2;
   console.log(isAnagram);
}

anagram();

