let grafica = document.querySelector("#grafica");
let tarjeta = document.querySelector("#tarjeta");
let but = document.querySelector("input[type='button']")

let opt = ""; let optText = "";
let valGra = ""; let valTar = "";

let vali = ["Intel", "AMD", "Nvidia"]; 
let Intel = ["HD 3000", "HD 4000", "IRIS 600"];
let AMD = ["RX Series 500", "Vega series", "RX Series 6000"];
let Nvidia = ["GTX Serie 1000", "GTX Serie 2000", "GTX Serie 3000"];

grafica.addEventListener("change", (e) => {
    while(tarjeta.hasChildNodes()) tarjeta.removeChild(tarjeta.firstChild);

    if(vali.includes(e.target.value)) {
        // eval permite ejecutar un string como si fuera código
        
        eval(vali[e.target.selectedIndex]).forEach(ele => {                  
            opt = document.createElement("option");
            opt.value = ele;
            optText = document.createTextNode(ele);
                            
            opt.appendChild(optText);
            tarjeta.appendChild(opt);
        })
    }
})
let boolTar = false;
tarjeta.addEventListener("click", () => {
    boolTar = true;
})

but.addEventListener("click", (e) => {
    e.preventDefault();

    let valGra = grafica.options.selectedIndex;

    // let valTar = tarjeta.options.selectedIndex;
    // (valGra !== 0 && valTar !== -1) en el if
    // Otra manera de hacerlo sin el tarjeta.addEventListener

    if(valGra === 0 || !boolTar) {
        alert("No se ha seleccionado una opción");
    }
})