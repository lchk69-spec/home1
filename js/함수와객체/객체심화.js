// 객체심화.js
const user = {
    name: :"김개발",
    age: 20,
    email: "kim@naver.com",
    //함수
    introduce: function(){
        return `안녕하세요 저는 ${this.name}입니다.`
    }
}

console.log(user.email);