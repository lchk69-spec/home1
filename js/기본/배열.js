let scores = [ 85, 60, 78, 92, 88 ];
console.log( scores[3] );
let fruits = [ `사과`, `바나나`, `오렌지` ];
console.log( fruits[1]);

let numbers = new Array(1,2,3,4,5);
console.log( numbers[1], numbers[3]);
let name = new Array(`홍길동`,`이순신`,`최영`);
console.log( name[2] );

let emptyArray = new Array(5);
console.log(emptyArray[4]);

emptyArray[0]=50;
console.log(emptyArray[0]);

let jumsu = [10,90,85,40];
let sum = jumsu[0] + jumsu[1] + jumsu[2] + jumsu[3];
console.log(sum);

let sum2=0;
for(let i=0; i<=3; i++){
    sum2= sum2 + jumsu[i];
}
console.log(sum2);

let dept=[`a`,`b`,`c`,`d`,`e`,`f`];
for(let i+0; i<=5; i++){
    console.log(dept[i]);
}