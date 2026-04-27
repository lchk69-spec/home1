//type.js
let studentAge = 20;
let height = 175.5;
let temperature = -5;

let StudentName="김개발"
let message = "오늘 온도는 " + temperature + "도입니다.";

let isStudent = true;
let isGraduated = false;

let futureJob;

let PreviousJob = null;

console.log(studentAge); // 결과: 20
console.log(typeof studentAge); // 결과: "number"
console.log(studentName); // 결과: 김개발
console.log(typeof studentName); // 결과: "string"
console.log(isStudent); // 결과: true
console.log(typeof isStudent); // 결과: "boolean"
console.log(futureJob); // 결과: undefined
console.log(typeof futureJob); // 결과: "undefined"
console.log(previousJob); // 결과: null
console.log(typeof previousJob); // 결과: "object" (JavaScript의 특이한 점!)