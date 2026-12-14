let dni = document.querySelector("#dni");
let errDni = document.querySelector("#errorNum");
let errLet = document.querySelector("#errorLet");
let letra = ["T", "R", "W", "A", "G", "M", "Y", "F", "P", "D", "X", "B", "N", "J", "Z", "S", "Q", "V", "H", "L", "C", "K", "E"];
let num = 0;
let dniLet = "";

dni.addEventListener("blur", () => {
    num = dni.value.substr(0,dni.value.length-1);
    dniLet = dni.value.substr(dni.value.length-1);
    
    if(num.toString().length != 8) errDni.style.display="block";
    if(letra[num % 23] !== dniLet) errLet.style.display="block";
})