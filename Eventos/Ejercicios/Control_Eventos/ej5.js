window.onload = () => {
    let arr = parseInt(Math.random() * window.innerHeight +1);
    let izq = parseInt(Math.random() * window.innerWidth +1);
    
    let div = document.querySelector("div");
    
    // La altura y el ancho no deja de cambiar así que lo guardo como constante
    const alt = window.innerHeight - 80;
    const ancho = window.innerWidth - 80;

    div.style.setProperty("top", arr+"px");
    div.style.left= izq+"px";
    
    let body = document.querySelector("body");
    let boton = null;
    let intervalo;


    body.addEventListener("keydown", (e) => {
        function parar () {
            boton = null;
            clearInterval(intervalo);
        }
        function movimiento () {
            boton = e.key;
            switch (e.key){
                case "ArrowLeft": 
                    if(izq - 20 > 0) izq -= 20;
                    else parar();
                    break;
                
                case "ArrowRight":
                    if(izq + 20 < ancho) izq += 20;
                    else parar();
                    break;

                case "ArrowUp":
                    if(arr - 20 > 0) arr -= 20;
                    else parar();
                    break;
                
                case "ArrowDown":
                    if(arr + 20 < alt) arr += 20;
                    else parar();
                    break;

                case (e.key !== boton):
                default:
                    parar ();
            }
            
            div.style.left= izq+"px";
            div.style.setProperty("top", arr+"px");

        }
        
        // a)
            // movimiento ();

        // b 
        if(boton === null) intervalo = setInterval(movimiento, 500);
        else if (boton !== e.key) parar ();
    }) 
}