let a = 5;
let b = 7;
console.log(a,b);
const temp = a;
a=b;
b=temp;
console.log(a,b);
// --------------
// Destructuring:

let x = 3;
let y = 4;
console.log(x,y);
[x,y]=[y,x];
console.log(x,y);
