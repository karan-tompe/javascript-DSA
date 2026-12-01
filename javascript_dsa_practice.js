// 1. Snippet
// const length = 4;
// const numbers = [];
// let i;
// for (i = 0; i < length; i++);
// {
//   numbers.push(i + 1);
// }
// console.log(numbers);

// 2. convert to { siht si tpircsavaJ edoc}

// let string = "this is Javascript code";

// by using map
// let result = string
//   .split(" ")
//   .map(word => word.split("").reverse().join(""))
//   .join(" ");

// console.log(result);

// by using forEach
// let arr = string.split(" ");

// let reversed = [];

// arr.forEach(val => {
//   reversed.push(val.split("").reverse().join(""));
// });
//  by using for loop
// let newstring = string.split(" ");
// let dupString = [];
// for (var i = 0; i < newstring.length; i++) {
//   let duppString = newstring[i].split("").reverse().join("");
//   dupString.push(duppString);
// }
// console.log(dupString.join(" "));

// 3. convert to { siht si tpircsavaJ edoc} using map

// let string = "this is Javascript code";
// let newstring = string.split(" ");
// let newArr = newstring.map((val) => {
//   return val.split("").reverse().join("");
// });

// console.log(newArr.join(" "));

// 4. return count of substring

// console.log(str.match(/a/g).length);
// console.log(str.match(/abc/g).length);

// let count = 0;
// for (let i = 0; i < str.length; i++) {
//   if (str.charAt(i) == "a") {
//     count++;
//   }
// }
// console.log("Count:::", count);

// let subStr = "abc";

// let startIndex = -1;
// let count = 0;

// while (true) {
//   startIndex = str.indexOf(subStr, startIndex + 1);
//   if (startIndex == -1) {
//     break;
//   }
//   count++;
// }
// console.log(count);

// // 5. return count of specific character

// let count = 0;
// for (var i = 0; i < str.length; i++) {
//   let ch = str.charAt(i);
//   if (ch == "a") {
//     count++;
//   }
// }
// console.log(count);

// // 6. check plindrome

// let str = "madam";

// for (var i = 0, j = str.length - 1; i < j; i++, j--) {
//   if (str[i] == str[j]) console.log(str + " is Palindrome");
// }

// 7. find upper/lower/digit count
// let str = "aAbBcC dDeE1234f6";

// console.log(str.match(/[a-z]/g).length);
// console.log(str.match(/[A-Z]/g).length);
// console.log(str.match(/[0-9]/g).length);

// 8. replace values
// let str = "mumbai pune mum11bai";
// console.log(str.replace(/\s[0-9]/gi, "kk")); // So /\s[0-9]/gi matches a space followed by a single digit.
// // output mumbai pune mum11bai
// console.log(str.replace(/[0-9]/gi, "kk")); // So /\s[0-9]/gi matches a single digit.
// output mumbai pune mumkkkkbai

// 9. parseInt num
// let num = 123.12;

// console.log(Number.parseInt(num));
// console.log(Math.floor(num));

// 10. reverse the no

// while (num > 0) {
//   let d = num % 10;
//   num = Math.floor(num / 10);
//   // num = parseInt(num / 10);// this is also working

//   rnum = rnum * 10 + d;
// }
// console.log(rnum);

// let num = 123456;
// let revNum = 0;

// 11. math ppts
// let num = "1234.1234";

// console.log(Math.ceil(num));
// console.log(Math.floor(num));
// console.log(parseInt(num));

// 12. lower to upp and upper to lower
// var str = "aBcDeF";
// var outPut = "";
// for (var ch of str) {
//   if (/[a-z]/.test(ch)) outPut += ch.toUpperCase();
//   if (/[A-Z]/.test(ch)) outPut += ch.toLowerCase();
// }
// console.log(outPut);

// 13. snippet
// let aa = 10;
// let bb;
// bb = aa;
// bb = 15;

// console.log(aa, bb); // premitive datatype

// let aa = { name: "kkk" };
// let bb = aa;
// aa.name = "ttt";
// console.log(aa);
// console.log(bb); // derived datatype

// 14. copy deep
// let aa = {
//   name: "kkk",
//   adress: {
//     city: "pune",
//   },
// };

// let bb = JSON.parse(JSON.stringify(aa));

// bb.name = "ppp";
// bb.adress.city = "btr";

// console.log(aa);
// console.log(bb);

// 15. odd no
// let num = [1, 2, 3, 4, 5, 6, 7, 8];

// for (var i = 0; i < num.length; i += 2) {
//   console.log(num[i]);
// }

// 16. convert to upper case

// let city = ["Pune", "Nagpur", "Mumbai", "Pmm"];

// for (var ch of city) {
//   // if (ch.charAt() == "P") {
//   console.log(ch.toUpperCase());
//   // }
// }

// 17. remove duplicate and return array
// let arr = [1, 2, 3, 4, 5, 5, 6, 5, 2, 3];

// let newArr = Array.from(new Set(arr));
// console.log(newArr);
// function nonDuplicate(arr) {
//   let newArr = [];
//   for (let i = 0; i < arr.length; i++) {
//     if (!newArr.includes(arr[i])) {
//       newArr.push(arr[i]);
//     }
//   }
//   console.log(newArr);
// }
// nonDuplicate(arr);

// function nonDuplicate(arr) {
//   let newArr = [];
//   for (let ch of arr) {
//     if (!newArr.includes(ch)) newArr.push(ch);
//   }
//   console.log(newArr);
// }
// nonDuplicate(arr);

// let newArr = Array.from(new Set(arr));
// console.log(newArr);

// for (let i = 0; i < arr.length; i++) {
//   for (let j = i + 1; j < arr.length; j++) {
//     if (arr[i] === arr[j]) {
//       arr.splice(j);
//       output= [ 1, 2, 3, 4, 5 ] - as when condiiton true, This removes everything from index 5 onward!
//       arr.splice(j, 1);
//       output= [ 1, 2, 3, 4, 5, 6 ] - due to delte count remoes only one ele

//       j--;
//       If you don’t use j--, the for loop automatically increases j by 1 after the iteration.
//       That means you skip checking the next element.
//     }
//   }
// }
// console.log(arr);

// let newArr = Array.from(new Set([...arr]));
// console.log(newArr);

// 18. fibbonacchi series

// let number = 10;
// best for referance
// function fibonacci(num) {
// console.log(num);

//   let n1 = 0,
//     n2 = 1,
//     nextNum;
//   for (let i = 1; i <= num; i++) {
//     nextNum = n1 + n2;
//     n1 = n2;
//     n2 = nextNum;
//     console.log(n1);
//   }
//   return n1;
// }

//   if (num == 1 || num == 2) return 1;
//   else return fibonacci(num - 1) + fibonacci(num - 2);
// }
// console.log(fibonacci(number));

// let n1 = 0,
//   n2 = 1,
//   nextNumber;

// for (let i = 0; i <= number; i++) {
//   nextNumber = n1 + n2;
//   n1 = n2;
//   n2 = nextNumber;
// }
// console.log(nextNumber);

// for (var i = 1; i <= number; i++) {
//   console.log(n1);
//   nextNumber = n1 + n2;
//   n1 = n2;
//   n2 = nextNumber;
// }
// console.log(nextNumber);
// console.log(n1);
// console.log(n2);

// function fibonacci(num) {
//   var num1 = 0;
//   var num2 = 1;
//   var sum;
//   var i = 0;
//   for (i = 1; i <= num; i++) {
//     console.log(num1);
//     sum = num1 + num2;
//     num1 = num2;
//     num2 = sum;
//   }
//   return num2;
// }

// console.log("Fibonacci(5): " + fibonacci(5));
// console.log("Fibonacci(8): "+fibonacci(8)");

// function printFibonacci(n) {
//   let a = 0,
//     b = 1,
//     c;
//   //   console.log(a);
//   //   console.log(b);
//   for (let i = 1; i < n; i++) {
//     c = a + b;
//     a = b;
//     b = c;
//     console.log(a);
//   }
// }

// function printFibonacci(num) {
//   if (num == 1 || num == 2) {
//     return 1;
//   }
//   return printFibonacci(num - 1) + printFibonacci(num - 2);
// }

// let output = printFibonacci(15); // prints the first 10 numbers in the Fibonacci series
// console.log(output);

// // function fibonacci(n) {
// //   let a = 0,
// //     b = 1;
// //   // c = a + b;

// //   for (var i = 0; i < n; i++) {
// //     c = a + b;
// //     a = b;
// //     b = c;
// //     console.log(c);
// //   }
// // }
// // fibonacci(5);npm i @reduxjs/toolkit

// // 19. snippet

// var city1 = "pune";
// var city2 = "pune";
// var city3 = "pune";
// var city2 = "mumbai";
// console.log(city2 == city1);

// 20. covert array to object
// let arr = ["A", "B", "C"];

// let obj = arr.reduce(
//   (one, it, i) => ({
//     ...one,
//     [it]: i,
//   }),
//   {}
// );
// console.log(obj);

// let arr = ["A", "B", "C"];
// let obj = arr.reduce((one, it, i) => {
//   one[it] = i;
//   return one;
// }, {});
// console.log(obj);

// //21. curring

// function add(a) {
//   return function add1(b) {
//     return function add3(c) {
//       console.log(a + b + c);
//     };
//   };
// }

// add(3)(2)(1);

// //22. find maxx occuaring ele and counts

// let arr = ["a", "b", "c", "d", "a", "c", "b", "b"];

// function mostNumCount(ele) {
//   let num = {};
//   for (let i = 0; i <= arr.length; i++) {
//     let currentEle = arr[i];
//     if (num[currentEle]) {
//       num[currentEle]++;
//     } else {
//       num[currentEle] = 1;
//     }
//   }
//   console.log(num);

//   var mostFrequentNumber;
//   var maxCount = 0;
//   for (var ele in num) {
//     if (num[ele] > maxCount) {
//       maxCount = num[ele];
//       mostFrequentNumber = ele;
//     }
//   }
//   console.log(mostFrequentNumber, maxCount);
//   return mostFrequentNumber;
// }
// console.log(mostNumCount(arr));
// mostNumCount(arr);

// 22.a. find values and its repetation no
// let array = ["a", "b", "c", "d", "a", "c", "b", "b"];
// can be wrapped in functiom also
// let obj = {};
// for (let i = 0; i < array.length; i++) {
//   if (obj[array[i]]) {
//     obj[array[i]]++;
//   } else {
//     obj[array[i]] = 1;
//   }
// }
// console.log(obj);

// let arr = ["a", "b", "c", "d", "a", "c", "b", "b"];

// function maxNum(arr) {
//   let obj = {};
//   for (var i = 0; i < arr.length; i++) {
//     let num = arr[i];
//     if (obj[num]) {
//                           //obj[num]==obj.num accesing the object property name

//       obj[num]++;
//     } else {
//       obj[num] = 1;
//     }
//   }
//   let maxOccNum;
//   let maxCount = 0;

//   for (var ele in obj) {
//     if (obj[ele] > maxCount) {
//       console.log("obj", obj);
//       console.log("mmmm", obj[ele]);
//       console.log("www", ele);
//       maxCount = obj[ele];
//       maxOccNum = ele;
//     }
//   }
//   console.log(maxOccNum);
// }

// maxNum(arr);

// const objec = {
//   name: "karan",
//   email: "kar@",
// };
// if (objec[email]) {
//   console.log(objec[email]);
// } else {
//   objec[email] = 1;
// }

// function mostOccunrance(arr) {
//   let obj = {};

//   for (var i = 0; i < arr.length; i++) {
//     let currentEle = arr[i];

//     if (obj[currentEle]) {
//       obj[currentEle]++;
//     } else {
//       obj[currentEle] = 1;
//     }
//   }
//   let maxOccEle;
//   let maxCount = 0;

//   for (var ele in obj) {
//     if (obj[ele] > maxCount) {
//       maxCount = obj[ele];
//       maxOccEle = ele;
//     }
//   }
//   console.log(maxOccEle);
// }

// mostOccunrance(arr);

// 23. remove duplicate
// console.log(
//   "kkkkk",
//   arr.filter((val, i) => {
//     return arr.indexOf(val) !== i;
//   })
// );

// 24. find ab in String
// let str = "abcabcabcddabcd";
// let arr = str.split("ab").length - 1;
// console.log(arr);

// let subStr = "abc";
// let startIndex = -1;

// let count = 0;
// while (true) {
//   startIndex = str.indexOf(subStr, startIndex + 1);
//   if (startIndex !== -1) {
//     count++;
//   } else {
//     break;
//   }
// }
// console.log(count);

// let str = "abcdefabbcdef";

// let count = 0;
// for (var i = 0; i < str.length; i++) {
//   let ch = str.charAt(i);
//   // let ch = str[i];

//   if (ch == "b") {
//     count++;
//   }
// }
// console.log(count);

// 25. reverse Number
// let num = 123456;
// let rnum = 0;
// while (num > 0) {
//   let d = num % 10;
//   num = Math.floor(num / 10);
//   rnum = rnum * 10 + d;
// }
// console.log(rnum);

// var person;
// person = {
//   name: "kkk",
//   age: "25",
// };
// person.age = "30";
// person.id = "2";

// console.log(person);

// 26. snippet
// var person = {
//   name: "kkk",
//   age: "25",
// };

// let person2 = person; // assigned so same memory reference
// let person3 = { ...person }; // spread / shallow cloning no same memory location
// let person4 = JSON.parse(JSON.stringify(person)); // deep cloning

// person2.name = "jjj";
// person3.name = "lll";

// console.log("person", person);
// console.log("person2", person2);
// console.log(person3);
// console.log("person4", person4);

// 27. find sum of array

// let arr = ["1", "2", "3", "4", "5", "6"];

// let sum = 0;
// for (var i = 0; i < arr.length; i++) {
//   sum = sum + Number(arr[i]);
// }
// console.log(sum);

// let sum = arr.reduce((a, b) => {
//   return Number(a) + Number(b);
// }, 0);
// console.log(sum);

// 27. find min max

// let nums = [10, 25, 5, 93, 7];

// let min = nums[0];
// let max = nums[0];

// for (let n of nums) {
//   if (n < min) {
//     min = n;
//   } else if (n > max) {
//     max = n;
//   }
// }

// shortcut
// for (let val of nums) {
//   if (val < min) min = val;
//   if (val > max) max = val;
// }

// console.log(max);
// console.log(min);
// console.log(Math.max(...nums));

// 28. find sum of num and concat vals

// let nums = [10, "a", 25, "b", 5, "c", 93, "d", 7];
// let num = 0;
// let str = "";

// for (var ch of nums) {
//   if (typeof ch == "number") num += ch;
//   else str += ch;
// }
// console.log(num);
// console.log(str);

// 29. duplicate remove
// let arr = [1, 2, 2, 3, 4, 2, 5, 6, 2, 7, 3, 4, 5];

// for (var i = 0; i < arr.length; i++) {
//   let count = 1;
//   for (var j = i + 1; j < arr.length; j++) {
//     if (arr[i] == arr[j]) {
//       count++;
//       arr.splice(j, 1);
//     }
//   }

//   console.log(arr[i] + ":>" + count);
// }
// console.log(arr);

// function print(objj, obj2) {
//   console.log(obj.name);
//   console.log(this.name);
//   console.log(objj, obj2);
// }

// let obj = {
//   name: "karan",
//   age: "25",
// };

// print(obj);
// print.call(obj, "obj");
// print.apply(obj, ["obj1", "obj2", "obj3"]);

// let bindFun = print.bind(obj, 1, 2);
// bindFun();

// let obj1 = {
//   name: "patil",
//   age: "5",

//   print() {
//     console.log(this.name);
//   },
// };

// obj1.print.call(obj);

// let month = "may";

// switch (month) {
//   case "mar":
//   case "apr":
//   case "may": {
//     console.log("Monsoon");
//     break;
//   }
//   case "june": {
//     console.log("Summer");
//   }
// }

// let city = "pune";
// let city2 = new String("Pune");
// console.log(city);
// console.log(typeof city);
// console.log(typeof city2);

// let str = "aabbccddeeaabaabaacaad";
// console.log(str.split("aa").length - 1);

// console.log(str.match(/aa/gi).length);

// let sunStr = "aa";
// let startIndex = -1;
// let count = 0;
// while (true) {
//   startIndex = str.indexOf(sunStr, startIndex + 1);

//   if (startIndex != -1) {
//     count++;
//   } else {
//     break;
//   }
// }
// console.log(count);

// let str = "aabbccddeeaabaabaacaad";
// let count = 0;
// for (var ch of str) {
//   if (ch == "a") count++;
// }

// for (var ch in str) {
//   // if (str.charAt(ch) == "a") count++;

//   if (str[ch] == "a") count++;
// }

// console.log(count);

// let str = "aabbccddeeaabaabaacaad";

// console.log(str.split("").sort().join("~"));

// let arr = [1, 3, 5, 7, 9];

// let obje = arr.reduce((acc, it, i) => {
//   return { ...acc, [it]: i };
// }, {});

// console.log(obje);

// let str = "nitinn";
// let str = "nitinn";

// let subStr = str.split("").reverse().join("");
// str == subStr ? console.log("paind") : console.log(" not paind");

// for (var i = 0, j = str.length - 1; i < j; i++, j--) {
//   var isPalind = true;
//   if (str.charAt(i) === str.charAt(j)) {
//     isPalind = false;
//   }
// }
// if (isPalind) {
//   console.log("strinf is palind");
// } else {
//   console.log("strinf is not palind");
// }
// let strr = "nitinn";

// console.log(strr.concat(...strr));

// find count of lower, upper case and numbers count
// let match = "aaAAcDD234555";

// console.log(match.match(/[a-z]/g).length);
// console.log(match.match(/[A-Z]/g).length);
// console.log(match.match(/[0-9]/g).length);

// snippet
// let strin = "12234";
// let num = Number(strin);
// console.log(typeof strin);
// console.log(typeof num);

// let num1 = parseInt(strin);
// console.log(num1);
// console.log(typeof num1);
// let strin = 1234;
// let num2 = parseFloat(strin); // it convert string to number
// console.log(typeof num2);

// let num = 123.456;
// console.log(num.toFixed());
// console.log(num.toFixed(1));

// let num = 123456;

// let rnum = 0;
// while (num > 0) {
//   let d = num % 10;
//   num = parseInt(num / 10);
//   rnum = rnum * 10 + d;
// }
// console.log(rnum);

// let strr = "aBcDeFgH";
// let out = "";
// for (var ch of strr) {
//   if (/[a-z]/g.test(ch)) out += ch.toUpperCase();
//   if (/[A-Z]/g.test(ch)) out += ch.toLowerCase();
// }
// console.log(out);

// let obj = {
//   name: "karan",
//   mob: "9049554549",
//   add: {
//     lane: "kkkk",
//   },
// };

// let obj2 = obj;
// let obj2 = { ...obj };   // shLLOW CLONING
// let obj2 = Object.assign({}, obj); // shLLOW CLONING

// obj2.name = "patil";
// obj2.last = "Tompe";
// obj2.add.lane = "jjj";

// let obj3 = JSON.parse(JSON.stringify(obj));
// obj3.add.lane = "ooo";

// console.log("obj", obj);
// console.log(obj2);
// console.log("obj3", obj3);

// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// for (var i = 1; i < arr.length - 1; i += 2) {
//   console.log(arr[i] * 2);
// }

// let arr = ["pune", "mumbai", "nanded", "nashik"];

// for (var city of arr) {
//   let newCity = city.toUpperCase();
//   console.log(newCity);
// }
// for (var city in arr) {
//   let newCity = arr[city].toUpperCase();
//   console.log(newCity);
// }
// for (var city in arr) {
//   if (arr[city].charAt() == "n") console.log(arr[city].toUpperCase());
// }

// let arr = [10, 20, 30, 40, 50];

// let newArr = arr.map((val, i) => {
//   return val - 5;
// });
// console.log(newArr);

// let newArr2 = arr.forEach((val, i, arr) => {
//   return (arr[i] = val - 5);
// });
// console.log(newArr2);
// console.log(arr);

// 1 is not prime no ::: A prime number must have exactly two distinct positive factors:

// The number itself

// Example:

// 2 → factors: 1, 2 → ✔ prime

// 3 → factors: 1, 3 → ✔ prime

// 5 → factors: 1, 5 → ✔ prime
// let num = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// function checkPrime(val) {
//   if (val <= 1) return false;
//   for (let i = 2; i <= val / 2; i++) {
//     if (val % i === 0) return false;
//   }
//   return true;
// }
// let primeVal = num.filter(checkPrime);
// console.log(primeVal);

// function checkPrime(val) {
//   let isPrime = true;
//   for (var i = 2; i <= val / 2; i++) {
//     if (val % i == 0) {
//       isPrime = false;
//       // break;
//     }
//   }
//   return isPrime;
// }
// let output = num.filter(checkPrime);
// console.log(output);

// function checkPrime(val) {
//   for (var i = 2; i <= val / 2; i++) {
//     if (val % i !== 0) {
//       console.log(val, " is Prime");
//     } else {
//       console.log(val, " is not Prime");
//     }
//   }
// }
// checkPrime(12);

// let num = [11, 2, 3, 4, 5, 16, 71, 8, 9];
// console.log(num.sort((a, b) => a - b));

// let arr = [1, "a", 3, "c", 5, "d"];

// let num = 0;
// let str = "";

// arr.forEach((ele) => {
//   if (typeof ele == "number") num += ele;
//   else str += ele;
// });

// for (var ch of arr) {
//   if (typeof ch == "number") {
//     num += ch;
//   } else str += ch;
// }
// console.log(num);
// console.log(str);

// var arr = [1, 2, 3, 1, 2, 3, 4, 3, 2, 4];
// let filter = arr.filter((val, i) => {
//   return arr.indexOf(val) == i;
// });
// console.log(filter);

// let filter = arr.filter((val, i) => {
//   return arr.indexOf(val) == i;
// });
// console.log("filter");
// var arr = [1, 2, 3, 1, 2, 3, 4, 3, 2, 4];

// for (var i = 0; i < arr.length - 1; i++) {
//   var count = 1;
//   for (var j = i + 1; j < arr.length; j++) {
//     if (arr[i] == arr[j]) {
//       count++;
//       arr.splice(j--, 1);
//     }
//   }
//   console.log(arr[i] + "-" + count);
// }
// console.log(arr);

// function outer(a) {
//   function inner(b) {
//     console.log(a + b);
//   }
//   inner(9);
// }
// outer(2);

// function outer(a) {
//   return function inner(b) {
//     console.log(a + b);
//   };
// }
// outer(5)(4);

// let obj1 = { name: "karan", mob: "1234" };

// function print(country) {
//   console.log(this.name, country);
// }

// print.call(obj1, "kkk");

// let arr = [1, 2, 3, 4];

// const [a, b, , d] = arr;

// console.log(a, b, d);

// const obj = {
//   a: {
//     b: {
//       c: 10,
//     },
//   },
// };

// const {
//   a: {
//     b: { c },
//   },
// } = obj;

// console.log(c); // 10

// let obj = {
//   name: "kk",
//   last: "jj",
//   mob: "44",
// };

// const { name, mob } = obj;
// console.log(name, mob);

// let arr = [1, 2, 3];
// console.log(...arr);

// let str = "abcdefgh";
// let itr = str[Symbol.iterator]();
// console.log(itr.next().value);

// function myStr(str) {
//   let itr = str[Symbol.iterator]();
//   let obj = itr.next();
//   while (!obj.done) {
//     console.log(obj.value);
//     obj = itr.next();
//   }
// }
// myStr(str);

// function* f1() {
//   console.log("one");
//   yield 10;
//   console.log("two");
//   yield 20;
// }
// let gen = f1();
// console.log(gen.next());
// console.log(gen.next());

// let p = new Promise((resolve, reject) => {
//   reject("karan");
// })
//   .then((res) => console.log(res))
//   .catch((err) => console.log(err));

// let string = "abcabcdefabcsabc";
// let subStr = "abc";

// let count = 0;
// let startIndex = -1;

// while (true) {
//   startIndex = string.indexOf(subStr, startIndex + 1);
//   if (startIndex != -1) {
//     count++;
//   } else {
//     break;
//   }
// }
// console.log(count);

// let string = "abcabcdefabcasabc";
