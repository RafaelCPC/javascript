window.onload = () => {
    let ext = document.querySelector("#zona-exterior");
    let int = document.querySelector("#zona-interior");
    let boton = document.querySelector("#boton");
    let enl = document.querySelector("a");
    let form = document.querySelector("form");

    ext.addEventListener("click", () => {
        console.log("Es la zona exterior");
        
    })

    int.addEventListener("click", (e) => {
        console.log("Es la zona interior");
        
        // Parte 3.
       //  e.stopPropagation();

       // Parte 5.
       e.preventDefault();
    })

    boton.addEventListener("click", (e) => {
        console.log("Es el botón");
        
        e.stopImmediatePropagation();
    })

    boton.addEventListener("click", (e) => {
        console.log("Es el botón 2");
        
    })

    // Parte 5. 

    enl.addEventListener("click", (e) => {
        console.log("Es el enlace");
        e.preventDefault(); 
    })

    form.addEventListener("click", (e) => {
        console.log("Es el formulario");
        e.preventDefault(); 
    })
    /*
        Parte 1.
        Si pulsamos el botón nos salen todos los log. 
        Si pulsamos la zona interior solo nos sale el de esa zona y el exterior
        Si pulsamos el exterior solo sale ese.

        Parte 2.
        Si tenemos todo en fase de burbuja (todo false o nada) nos trae primero el log del elemento más específico (boton) luego el resto (interior, exterior)
        Si tenemos las dos zonas en fase de captura nos trae primero la fase de captura y los elementos más generales (exterior, interior, boton)
    
        Parte 3.
        Si añadimos stopPropagation a la zona interior solo nos sale el boton y la zona interior
        Si añadimos el stop al botón y lo pulsamos, solo nos sale el botón

        Parte 4.
        Si tenemos los dos listener asociado al botón se ejecutan los dos. En el momento en el que añadimos
        stopInmediatePropagation solo se ejecuta ese event listener. Es decir, que el segundo listener no se usa.
        Esto se debe a que este método previene otros listener del mismo elemento

        Parte 5.
        Como vemos en la zona interior, el método preventDefault no para la propagación

        */
}