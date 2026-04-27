// 세 가지 문자열 생성 방법
let message1 = '안녕하세요!';
let message2 = "반갑습니다!";
let message3 = `환영합니다!`;

let userName = "김개발";
let productName = "MacBook Pro";

//요구사항 "김개발님이 선택하신 MacBook Pro"를 출력하고 싶다
//방법 엣날 
console.log( userName + "님이 선택하신" + productName );

//요즘 방법 ES6 버전 방법
console.log(`${userName}님이 선택하신 ${productName}`):
