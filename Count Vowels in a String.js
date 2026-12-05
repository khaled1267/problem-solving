function countVowels(str) {
    const vowels = ['a', 'e', 'i', 'o', 'u'];
    let count = 0; 
    for (let i=0; i<str.length; i++ )
    if ("aeiou".includes(str[i])) {
  count++
}
return count;
}


console.log(countVowels("hello"));
console.log(countVowels("javascript"));
console.log(countVowels("education"));