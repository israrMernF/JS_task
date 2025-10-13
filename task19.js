let num = 153;    //এটা বুঝতে হবে 
let original = num;

let digit1 = Math.floor(num / 100);
let digit2 = Math.floor((num % 100) / 10);
let digit3 = num % 10;

let sum = digit1**3 + digit2**3 + digit3**3;

if (sum === original) {
    console.log("Armstrong");
} else {
    console.log("Not Armstrong");
}
