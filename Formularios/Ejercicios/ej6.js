// SI uso DEFER en Script
    let tex1 = document.querySelector("#tex1");
    let tex2 = document.querySelector("#tex2");
    let bot1 = document.querySelector("#comp");

    let texArr1; let texArr2; let ana = true;
    bot1.addEventListener("click", () => {
        if(tex1 === "" && tex2 === "") {
            alert("Los campos están vacíos")
        } else {
            texArr1 = tex1.value.split("");
            texArr2 = tex2.value.split("");

            let i = 0;
            if(texArr1.length === texArr2.length){
               while (ana && i < texArr1.length) {
                    ana = texArr2.includes(texArr1[i]);
                    texArr2.splice(texArr2.indexOf(texArr1[i]),1);
                    i++;   
                }     
                if(ana) alert("Si son anagramas"); 
                else alert("Las letras no coinciden");
            } else alert("No tienen el mismo tamaño");
        }
    })