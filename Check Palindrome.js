function isPalindrome(str) {

   let original= str
    let reversed= str.split("").reverse().join("");
    return original === reversed;

}

console.log(isPalindrome("racecar"));
console.log(isPalindrome("hello"));
console.log(isPalindrome("madam"));
console.log(isPalindrome("level"));