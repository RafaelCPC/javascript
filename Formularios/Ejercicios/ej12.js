let envi = document.querySelector("form");
let corr = true; 

// DNI
let dni = document.querySelector("#dni");
let letra = ["T", "R", "W", "A", "G", "M", "Y", "F", "P", "D", "X", "B", "N", "J", "Z", "S", "Q", "V", "H", "L", "C", "K", "E"];
let num = 0;
let dniLet = "";

// Nombre
let nom = document.querySelector("#nombre");

// Apellidos
let ape = document.querySelector("#apellidos");

// Fecha
let fecha = document.querySelector("#fecha");
let fecArr= []; let fechaHoy; let fechaNac

// Web
let web = document.querySelector("#web");
let formWeb = "";

// Contraseña
let pass = document.querySelector("#pass");

envi.addEventListener("submit", (e) => {
    let err = false;
    e.preventDefault();
    corr = true; 

    // DNI
    num = dni.value.substr(0,dni.value.length-1);
    dniLet = dni.value.substr(dni.value.length-1);
    
    if((num.toString().length != 8 || letra[num % 23] !== dniLet) && !err) {
        alert("El DNI no es correcto");
        dni.focus();
        corr = false;
        err = true;
    }


    // Nombre
    if(nom.value === "") {
        alert("El nombre no es correcto");
        nombre.focus();
        corr = false;
    }

    // Apellidos
    if(nom.value === "") {
        alert("Los apellidos no son correctos");
        ape.focus();
        corr = false;
    }

    // Fecha
    fecArr = fecha.value.split("/")
    
    if(fecArr.length == 3 ) {
        fechaNac = new Date (`${fecArr[2]}-${fecArr[1]}-${fecArr[0]}`);
        fechaHoy = new Date;
    }
    
    
    // Si la fecha no tiene tres /, si la fecha introducida es después de la actual y si la fecha introducida no existe
    if(fecArr.length < 3 || fechaHoy < fechaNac || isNaN(fechaNac.getTime())) {
        alert("La fecha no está en formato dd/mm/aaaa");
        fecha.focus();
        corr = false;
    }
    
    // Web
    formWeb = web.value.substr(0,8);
    if(formWeb !== "https://") {
        alert("La web no tiene el formato adecuado");
        web.focus();
        corr = false;
    }
    
    // Contraseña
    if(pass.value.length < 8 || pass.value.length > 12) {
        alert("La contraseña debe tener entre 8 y 12 caracteres");
        pass.focus();
        corr = false;
    }
    
    if(corr) e.submit();
})