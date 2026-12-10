let text = document.querySelector("textarea");
let bot1 = document.querySelector("input[type='button']");

let div; let divText;
// c)
//text.setAttribute("maxlength", 100);
text.addEventListener("input", (e) => {
    if(text.value.length > 100) text.setAttribute("maxlength", 100);
    
})


bot1.addEventListener("click", () => {
    div = document.createElement("div");
    console.log("Longitud del texto: " + text.value.length);
    
    divText = document.createTextNode(text.value.slice(0,50));
    console.log("Longitud del div: " + divText.length);
    
    div.appendChild(divText);
    document.body.appendChild(div);
})