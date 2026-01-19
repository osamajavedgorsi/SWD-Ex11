/*
find the factorial of the given method by reduce method and by for loop
*/
// FACTORIAL BY REDUCE METHOD(FIRST WAY)

let x = parseInt(prompt("enter number to find factorial: "));
let n=[];
for (let i=x; i>=1; i--){
    n.push(i);
}

console.log(n.reduce((count, curr)=>{
    return count * curr;
})
);





// FACTORIAL BY FOR LOOP(SECOND WAY)
let fact= 1;
for( let ind=x; ind>=1; ind--){
    fact=fact*ind;
}
console.log(fact);