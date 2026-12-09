window.onload = () => {
    let tex1 = document.querySelector("#tex1");
    let tex2 = document.querySelector("#tex2");
    let bot1 = document.querySelector("#copiar");
    bot1.addEventListener("click", (e) => {
        e.preventDefault();
        tex2.value = tex1.value;
    })
}