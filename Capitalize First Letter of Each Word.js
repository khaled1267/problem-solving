function titleCase(str){
    str = str.toLowerCase().split(" ");
    let result = str.map(function(word) {
        return word.replace(word[0], word[0].toUpperCase());
    });
    return result.join(" ");
}
console.log(titleCase("hello world"));
console.log(titleCase("javascript is fun"));
console.log(titleCase("i love programming"));