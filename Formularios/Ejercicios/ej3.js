window.onload = () => {
    let check = document.querySelectorAll("input[type='checkbox']");
    let bot = document.querySelector("input[type='submit']");
    let caja = document.querySelector("textarea");

  /*   bot.addEventListener("click", (e) => {
        e.preventDefault();
        check.forEach(el => {
            if(el.checked) {
                caja.value += `${el.value} \n`;
            }      
        });
    }) */

    check.forEach(e => {
        e.addEventListener("change", (e) => {
            if(e.target.checked) {
                caja.value += `${e.target.value} \n`;
            } else {
                caja.value = caja.value.replace( `${e.target.value} \n`, "");
            }
        })
    });
}