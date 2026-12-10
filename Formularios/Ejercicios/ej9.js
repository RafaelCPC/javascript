let div = document.querySelector("div");
let radio = document.querySelectorAll("input[type='radio']");
radio.forEach(e => {
    e.addEventListener("check", () => {
        div.style.setProperty("background-color", e.target.value);
    })
});