
function arrFrequency() {
    let fruits: string[] = ['apple', 'banana', 'apple', 'orange', 'banana', 'banana', 'apple'];
    let count: { [key: string]: number } = {};

    for (let fruit of fruits) {
        count[fruit] = count[fruit] ? count[fruit] + 1 : 1;
    }
    console.log(count)
}

arrFrequency();

function duplicatChar() {
    let text = 'programming';
    let count: { [keys: string]: number } = {};
    const duplicates:string[] = [];
    for (const char of text) {
        count[char] = (count[char] || 0) + 1;
    }

    for (const char in count) {
        if(count[char] > 1){
            duplicates.push(char);
        }
    }
    console.log(duplicates)

}

duplicatChar();

function twoSum(){
    let arr1 = [1,3,5];
    let arr2 = [2,3,4,6];
    let arr3 = [...arr1, ...arr2];
    let mergeSortArray = [...new Set(arr3)]
    console.log(mergeSortArray.sort((a,b)=> a-b));
}

twoSum();