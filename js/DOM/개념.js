function changeContent() {
    let title = document.getElementById("title");
    let message = document.getElementById("message");

    title.textContent = "바꿈";
    message.textContent = "메시지 바꿈";
    title.style.color = "#4710a0";
    message.style.color = "#4e091b";
    message.style.fontSize = '20px';
}

const highlight = () => {
    // 1. 변수에 담아줘야 아래에서 쓸 수 있어
    const container = document.querySelector(".container");
    let title = document.querySelector("#title");
    let conH2 = document.querySelector(".container h2");
    let profuct = document.querySelector(".product")
    // 2. backgrounColor -> backgroundColor (d 추가)
    title.style.backgroundColor = "pink";
    container.style.backgroundColor = "yellow";
    conH2.style.backgroundColor = "blue";
    product.style.color = "red";

    productAll.forEach((p, index)=>{
        product.style.backgroundColor = ` #fc922f`;
        product.style.fontSize = "40px";
        product.style.weight = "800";
    })
}