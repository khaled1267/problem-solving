function checkSign(n) {

if (n>0){
    return 'positive'

}

 else if(n<0){
return 'negative'
}
return "Zero"

}

console.log(checkSign(-5)); // negative
console.log(checkSign(0));  // zero
console.log(checkSign(8));  // positive