// armstrong_number 
// 153 = 1 * 1 * 1 + 5 * 5 * 5 + 3 * 3 * 3

let num = 153;
let d1 = Math.floor(num / 100);  // 1 pabo
let d2 = Math.floor((num % 100) / 10) // 5 pabo
let d3 = num % 10; // 3 pabo 
let sum = d1 ** 3 + d2 ** 3 + d3 ** 3;

if (sum === num){
    console.log("Armstrong");
}
else{
    console.log("Not Armstrong");
}