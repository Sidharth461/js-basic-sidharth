let score ="33abc";

let isLoggedIn=Number(score);
console.log(isLoggedIn);
console.log(typeof isLoggedIn)

//"33" > number  33 
//~ "33abc" NaN 

//case 2
let boolean  =1;

let Isboolean = Boolean(boolean)
console.log(Isboolean);
console.log(typeof Isboolean)

//case 3:
let ar ={}

let Isobject = Array(ar)
console.log(Isobject)
console.log(typeof Isobject)

//if we convert the {} into array then typeof ar is object:

// operator increment:

//? postfix increment
let x =3;

const y =x++
console.log(`x:${x},y:${y}`)
//- This is post-increment, which means:- y gets the current value of x (which is 3).- Then x is incremented to 4.

//~preffix increment
let a =3;
const b =++a;
console.log(`a:${a},b:${b}`)
//-  This is pre-increment, which means:- a is incremented first, becoming 4.- Then b gets the new value of a (which is 4).
