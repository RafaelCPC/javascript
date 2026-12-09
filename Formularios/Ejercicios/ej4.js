window.onload = () => {
    let tex1 = document.querySelector("#tex1");
    let tex2 = document.querySelector("#tex2");
    let bot1 = document.querySelector("#bot1");
    let conv = document.querySelector("select");
    let conver = 0;

    bot1.addEventListener("click", (e) => {
        e.preventDefault();
        tex2.value = tex1.value;
        if(conv.value == "eur") {
            conver = parseInt(tex1.value) * 0.83 + " $";
        } else {
            conver = parseInt(tex1.value) * 1.2 + " €";
        }
        tex2.value = conver;

    })
}