let div = document.querySelector("div");
let radio = document.querySelectorAll("input[type='radio']");

radio.forEach(e => {    
    e.addEventListener("change", () => {
        div.style.setProperty("background-color", e.value);
    })
});