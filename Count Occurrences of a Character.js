function countChar(str, char) {
    return str.split(char).length - 1;
}

console.log(countChar("banana", "a")); // 3
console.log(countChar("programming", "m")); // 2
console.log(countChar("hello", "l")); // 2 