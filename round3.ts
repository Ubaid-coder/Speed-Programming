const arr: number[] = [10, 20, 30, 40, 50];

/* Question 1 */
function Total(arr: number[]): number {
    let total = arr.reduce((acc, curr) => {
        return acc + curr;
    });
    return total;
};
console.log(Total(arr));

/* Question 2 */
function Average(arr: number[]): number {
    let avg = Total(arr) / arr.length;
    return avg;
}
console.log(Average(arr));

console.log(Math.max(...arr));
console.log(Math.min(...arr));

function secondMax() {
    let newArr = arr.filter((e) => {
        return e !== Math.max(...arr);
    })
    let secondMax = Math.max(...newArr);
    return secondMax;
}

function ReverseArray() {
    let arr = [1, 2, 3, 4];
    console.log(arr.reverse());
}
ReverseArray();

function countEvenOdd() {
    let arr = [3, 4, 6, 7, 8, 1, 9]
    let Even = 0, Odd = 0;
    arr.forEach((elem) => {
        if (elem % 2 == 0) Even++;
        else Odd++;
    })
    console.log(`Even:${Even}\nOdd:${Odd}`)
}

countEvenOdd();

function RemoveDuplicates() {
    let arr = [4, 5, 4, 6, 7, 5, 8, 4];
    let uniqueArr = [...new Set(arr)];
    console.log(uniqueArr.sort((a, b) => a - b));
}

RemoveDuplicates()

function frequencyCount() {
    let arr = [2, 3, 2, 4, 3, 2];
    let counts: { [key: number]: number } = {};
    arr.forEach((num) => {
        counts[num] = counts[num] ? counts[num] + 1 : 1;
    });
    console.log(counts);
    return counts;
}

frequencyCount();

function rotateArray() {
    let arr = [1, 2, 3, 4, 5];
    let newArr = [...arr.slice(2), ...arr.slice(0,2)];
    console.log(newArr)
}

rotateArray();