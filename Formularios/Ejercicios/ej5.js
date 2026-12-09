window.onload = () => {
    let nom = document.querySelector("input[name='nombre']");
    let prof = document.querySelector("input[name='job']");
    let bot = document.querySelector("input[type='button']");

    document.addEventListener("change", () => {
        if(nom.value !== "" && prof.value !== "") {
            bot.disabled = false;
            bot.addEventListener("click", (e) => {
                e.preventDefault();
                if(confirm("Quieres borrar?")) {
                    nom.value = "";
                    prof.value = "";
                }
            })   
        } else bot.setAttribute("disabled", true);
    })

}