window.onload = () => {
    let tex1 = document.querySelector("#tex1");
    let tex2 = document.querySelector("#tex2");
    tex1.addEventListener("input", () => {
        tex2.value = tex1.value;
    })
}